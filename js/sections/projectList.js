'use strict';

import { createElement } from '../core/dom.js';
import createIcon from '../components/icon.js';
import { createButton } from '../components/ui.js';
import createProjectCard from '../components/projectCard.js';
import { getRepositoryData } from '../components/githubStats.js';
import { refreshRepositoryList } from '../services/github.js';
import { categories, statuses, techs } from '../data/catalog.js';
import { compareNewestFirst, projects } from '../data/projects/index.js';

/** The filters, with their value when nothing is chosen. They are kept in the address. */
const DEFAULT_FILTERS = {
    search: '',
    category: '',
    tech: '',
    status: '',
    sort: 'newest'
};

/**
 * Creates the list of all projects with a search box and filters (category, technology, status and
 * order). Filtering only moves the cards that are already built, and the choice is kept in the
 * address, so a filtered list can be shared as a link.
 *
 * @param {object} context - The app context.
 * @returns {HTMLElement} The section.
 */
export default function createProjectList( context ) {
    const { translate } = context;

    const filters = readFiltersFromAddress( context.urlParameters );
    const sortFunctions = createSortFunctions( translate );

    if ( !( filters.sort in sortFunctions ) ) {
        filters.sort = DEFAULT_FILTERS.sort;
    }

    // Every card is built once; filtering only shows, hides and reorders them
    const cardsByProjectId = new Map( projects.map( project => [ project.id, createProjectCard( context, project ) ] ) );
    let isFirstUpdate = true;

    // The parts of the page that change with the filters
    const grid = createElement( 'div', { class: 'project-grid' } );
    const resultCount = createElement( 'p', { class: 'filters__count', role: 'status', 'aria-live': 'polite' } );

    const clearButton = createElement( 'button', {
        class: 'link-button',
        type: 'button',
        onClick: () => clearFilters()
    }, createIcon( 'reset', { size: 15 } ), translate( 'projects.filters.clear' ) );

    const emptyMessage = createElement( 'div', { class: 'empty', hidden: true },
        createIcon( 'search', { size: 32 } ),
        createElement( 'p', null, translate( 'projects.filters.empty' ) ),
        createButton( { label: translate( 'projects.filters.clear' ), icon: 'reset', variant: 'ghost', onClick: () => clearFilters() } )
    );

    // The search box and the selects
    const controls = createControls( context, filters, Object.keys( sortFunctions ), changes => changeFilters( changes ) );

    /** Shows the matching cards in order, and updates the count and the address. */
    function updateList() {
        const visibleProjects = projects
            .filter( project => matchesFilters( translate, project, filters ) )
            .sort( sortFunctions[ filters.sort ] );

        const visibleCards = visibleProjects.map( project => cardsByProjectId.get( project.id ) );
        grid.replaceChildren( ...visibleCards );

        // Cards shown after the first drawing appear at once, without waiting for the scroll
        if ( !isFirstUpdate ) {
            visibleCards.forEach( card => card.classList.add( 'is-visible' ) );
        }
        isFirstUpdate = false;

        resultCount.textContent = translate( 'projects.filters.count', { shown: visibleProjects.length, total: projects.length } );
        emptyMessage.hidden = visibleProjects.length > 0;
        clearButton.hidden = filtersAreDefault( filters );

        writeFiltersToAddress( filters );
    }

    /**
     * Changes some filters and updates the list.
     *
     * @param {object} changes - The filters to change.
     */
    function changeFilters( changes ) {
        Object.assign( filters, changes );
        updateList();
    }

    /** Clears every filter and updates the list. */
    function clearFilters() {
        Object.assign( filters, DEFAULT_FILTERS );

        for ( const [ filterName, control ] of Object.entries( controls ) ) {
            control.value = DEFAULT_FILTERS[ filterName ];
        }

        updateList();
    }

    updateList();

    // Fresh numbers from GitHub for every card (the cards redraw their own line)
    refreshRepositoryList();

    // The page: heading, filters, count and grid
    const heading = createElement( 'header', { class: 'section__head' },
        createElement( 'p', { class: 'eyebrow' }, translate( 'projects.eyebrow' ) ),
        createElement( 'h1', { id: 'projects-title' }, translate( 'projects.title' ) ),
        createElement( 'p', { class: 'lead' }, translate( 'projects.lead' ) )
    );

    const filterForm = createElement( 'form', { class: 'filters', role: 'search', onSubmit: event => event.preventDefault() },
        createField( translate( 'projects.filters.search' ), 'search', controls.search, 'search' ),
        createField( translate( 'projects.filters.category' ), 'category', controls.category, 'folder' ),
        createField( translate( 'projects.filters.tech' ), 'tech', controls.tech, 'code' ),
        createField( translate( 'projects.filters.status' ), 'status', controls.status, 'clock' ),
        createField( translate( 'projects.filters.sort' ), 'sort', controls.sort, 'filter' )
    );

    return createElement( 'section', { class: 'section section--first', 'aria-labelledby': 'projects-title' },
        createElement( 'div', { class: 'container' },
            heading,
            filterForm,
            createElement( 'div', { class: 'filters__bar' }, resultCount, clearButton ),
            grid,
            emptyMessage
        )
    );
}

/**
 * Creates the search box and the selects, already showing the current filters.
 *
 * @param {object} context - The app context.
 * @param {object} filters - The current filters.
 * @param {string[]} sortIds - The available orders.
 * @param {(changes: object) => void} onChange - Called with the filter that changed.
 * @returns {object} The controls, by filter name.
 */
function createControls( context, filters, sortIds, onChange ) {
    const { translate } = context;

    // How many projects have each category, technology and status (shown in the options)
    const projectsPerCategory = countValues( projects.flatMap( project => project.categories ) );
    const projectsPerTech = countValues( projects.flatMap( project => project.techs ) );
    const projectsPerStatus = countValues( projects.map( project => project.status ) );

    // The options of each select: [ value, label ]
    const categoryOptions = categories
        .filter( category => projectsPerCategory.has( category.id ) )
        .map( category => [ category.id, `${ translate( `projects.categories.${ category.id }` ) } (${ projectsPerCategory.get( category.id ) })` ] );

    const techOptions = Object.entries( techs )
        .filter( ( [ techId ] ) => projectsPerTech.has( techId ) )
        .sort( ( [ , firstTech ], [ , secondTech ] ) => firstTech.name.localeCompare( secondTech.name ) )
        .map( ( [ techId, tech ] ) => [ techId, `${ tech.name } (${ projectsPerTech.get( techId ) })` ] );

    const statusOptions = statuses
        .filter( status => projectsPerStatus.has( status ) )
        .map( status => [ status, `${ translate( `projects.statuses.${ status }` ) } (${ projectsPerStatus.get( status ) })` ] );

    const sortOptions = sortIds.map( sortId => [ sortId, translate( `projects.sort.${ sortId }` ) ] );

    const searchBox = createElement( 'input', {
        class: 'field__input',
        type: 'search',
        id: 'filter-search',
        value: filters.search,
        autocomplete: 'off',
        placeholder: translate( 'projects.filters.searchPlaceholder' ),
        onInput: event => onChange( { search: event.target.value } )
    } );

    return {
        search: searchBox,
        category: createSelect( 'category', translate( 'projects.filters.allCategories' ), categoryOptions, filters, onChange ),
        tech: createSelect( 'tech', translate( 'projects.filters.allTechs' ), techOptions, filters, onChange ),
        status: createSelect( 'status', translate( 'projects.filters.allStatuses' ), statusOptions, filters, onChange ),
        sort: createSelect( 'sort', null, sortOptions, filters, onChange )
    };
}

/**
 * Creates a select for one filter.
 *
 * @param {string} filterName - The filter (`category`, `tech`...).
 * @param {string|null} noFilterLabel - The label of the "all" option (none for the order).
 * @param {Array<[string, string]>} options - The values and their labels.
 * @param {object} filters - The current filters (to mark the chosen option).
 * @param {(changes: object) => void} onChange - Called with the new value.
 * @returns {HTMLSelectElement} The select.
 */
function createSelect( filterName, noFilterLabel, options, filters, onChange ) {
    const noFilterOption = noFilterLabel && createElement( 'option', { value: '' }, noFilterLabel );

    const optionElements = options.map( ( [ value, label ] ) => createElement( 'option', {
        value,
        selected: value === filters[ filterName ]
    }, label ) );

    return createElement( 'select', {
        class: 'field__input',
        id: `filter-${ filterName }`,
        onChange: event => onChange( { [ filterName ]: event.target.value } )
    }, noFilterOption, optionElements );
}

/**
 * Wraps a control with its label and icons.
 *
 * @param {string} label - The label.
 * @param {string} filterName - The filter.
 * @param {HTMLElement} control - The input or select.
 * @param {string} iconName - The icon on the left.
 * @returns {HTMLElement} The field.
 */
function createField( label, filterName, control, iconName ) {
    const isSelect = control.tagName === 'SELECT';

    return createElement( 'div', { class: [ 'field', `field--${ filterName }` ] },
        createElement( 'label', { class: 'field__label', for: control.id }, label ),
        createElement( 'div', { class: 'field__control' },
            createIcon( iconName, { size: 16 } ),
            control,
            isSelect && createIcon( 'chevronDown', { size: 16 } )
        )
    );
}

/**
 * The ways the list can be ordered (labels: `projects.sort.<id>`).
 *
 * @param {Function} translate - The translation function (to sort by the translated name).
 * @returns {Record<string, Function>} The comparison function of each order.
 */
function createSortFunctions( translate ) {
    const projectName = project => translate( `projects.items.${ project.id }.name` );
    const starsOf = project => getRepositoryData( project )?.stars ?? -1;

    return {
        newest: compareNewestFirst,
        oldest: ( firstProject, secondProject ) => compareNewestFirst( secondProject, firstProject ),
        name: ( firstProject, secondProject ) => projectName( firstProject ).localeCompare( projectName( secondProject ), translate.intlLocale ),
        stars: ( firstProject, secondProject ) => starsOf( secondProject ) - starsOf( firstProject ) || compareNewestFirst( firstProject, secondProject )
    };
}

/**
 * Tells whether a project passes all the filters.
 *
 * @param {Function} translate - The translation function (the search looks in the translated texts).
 * @param {object} project - The project.
 * @param {object} filters - The current filters.
 * @returns {boolean} True when the project must be shown.
 */
function matchesFilters( translate, project, filters ) {
    const searchedText = filters.search.trim().toLocaleLowerCase( translate.intlLocale );

    if ( searchedText ) {
        const projectTexts = [
            translate( `projects.items.${ project.id }.name` ),
            translate( `projects.items.${ project.id }.tagline` ),
            ...project.techs.map( techId => techs[ techId ].name )
        ].join( ' ' ).toLocaleLowerCase( translate.intlLocale );

        if ( !projectTexts.includes( searchedText ) ) {
            return false;
        }
    }

    if ( filters.category && !project.categories.includes( filters.category ) ) {
        return false;
    }

    if ( filters.tech && !project.techs.includes( filters.tech ) ) {
        return false;
    }

    if ( filters.status && project.status !== filters.status ) {
        return false;
    }

    return true;
}

/**
 * Reads the filters from the address (`?category=web&tech=kotlin`).
 *
 * @param {URLSearchParams} urlParameters - The address's parameters.
 * @returns {object} The filters, with the default value for the missing ones.
 */
function readFiltersFromAddress( urlParameters ) {
    const filters = {};

    for ( const [ filterName, defaultValue ] of Object.entries( DEFAULT_FILTERS ) ) {
        filters[ filterName ] = urlParameters.get( filterName ) ?? defaultValue;
    }

    return filters;
}

/**
 * Writes the filters in the address (without reloading the page); default values are left out.
 *
 * @param {object} filters - The current filters.
 */
function writeFiltersToAddress( filters ) {
    const address = new URL( window.location.href );

    for ( const [ filterName, value ] of Object.entries( filters ) ) {
        if ( value === DEFAULT_FILTERS[ filterName ] ) {
            address.searchParams.delete( filterName );
        } else {
            address.searchParams.set( filterName, value );
        }
    }

    history.replaceState( null, '', address );
}

/**
 * Tells whether every filter has its default value.
 *
 * @param {object} filters - The current filters.
 * @returns {boolean} True when nothing is filtered.
 */
function filtersAreDefault( filters ) {
    return Object.entries( DEFAULT_FILTERS ).every( ( [ filterName, defaultValue ] ) => filters[ filterName ] === defaultValue );
}

/**
 * Counts how many times each value appears in a list.
 *
 * @param {string[]} values - The values.
 * @returns {Map<string, number>} Each value with its count.
 */
function countValues( values ) {
    const counts = new Map();

    for ( const value of values ) {
        counts.set( value, ( counts.get( value ) ?? 0 ) + 1 );
    }

    return counts;
}
