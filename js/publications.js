const publications = [
  {
    id: 1,
    title: "Land Tenure Security and Forest Cover in the Colombian Amazon",
    authors: "Jones, K. W., Cabra-Ruiz, N., Correa Sánchez, N., Molina González, E., Vélez, M. A.",
    publication: "<b>Frontiers in Forests and Global Change</b>, 7, 1487898 (2024)",
    date: "2024-01-01",
    type: "publication",
    link: "https://www.frontiersin.org/journals/forests-and-global-change/articles/10.3389/ffgc.2024.1487898/full",
    dataset: null
  },
  {
    id: 2,
    title: "Forced Displacement, the Perpetuation of Autocratic Leaders, and Development in Origin Countries",
    authors: "Cabra-Ruiz, N., Rozo, S. V., Sviatschi, M. M.",
    publication: "<b>National Bureau of Economic Research</b>, Working Paper No. 33131 (2024). Under review",
    date: "2024-01-01",
    type: "working_paper",
    link: "https://www.nber.org/papers/w33131",
    dataset: null
  },
  {
    id: 3,
    title: "Una caracterización histórica de los partidos políticos de Colombia: 1958-2022",
    authors: "Cabra-Ruiz, N., Torres, S., Wills-Otero, L., Castilla-Gutiérrez, V.",
    publication: "<b>Documento CEDE</b>, (36) (2023)",
    date: "2023-01-01",
    type: "working_paper",
    link: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4640151",
    dataset: "https://datahub.uniandes.edu.co/dataset.xhtml?persistentId=doi:10.57924/XNHDBQ",
    is_dataset: true
  },
  {
    id: 4,
    title: "El Baile Rojo: impacto de la violencia política sobre el comportamiento electoral, el caso de la Unión Patriótica (1984-2007)",
    authors: "Cabra-Ruiz, N.",
    publication: "<b>Documentos CEDE</b> 20683, Universidad de los Andes, Facultad de Economía – CEDE (2023)",
    date: "2023-01-01",
    type: "working_paper",
    link: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4402335",
    dataset: null
  },
  {
    id: 5,
    title: "Café ¿alternativa para la sustitución de cultivos de uso ilícito?",
    authors: "Bobadilla, S., Cabra, N., Escobar, N.",
    publication: "<b>Econografos - Escuela de Economía</b> 017286, Universidad Nacional de Colombia-FCE-CID (2019)",
    date: "2019-01-01",
    type: "working_paper",
    link: "https://ideas.repec.org/p/col/000176/017286.html",
    dataset: null
  },
  {
    id: 6,
    title: "Evaluación de la Misión Bogotá S.XXI en la cobertura de servicios públicos domésticos (1990-2017)",
    authors: "Cabra, N.",
    publication: "<b>Econografos – Facultad de Ciencias Económicas</b> 017215, Universidad Nacional de Colombia (2019)",
    date: "2019-01-01",
    type: "working_paper",
    link: "https://econpapers.repec.org/paper/col000176/017215.htm",
    dataset: null
  },
  {
    id: 7,
    title: "Determinantes de la violencia homicida en Bogotá 2002-2010",
    authors: "Cabra, N., Escobar, N., Herrera, A.",
    publication: "<b>Econografos Escuela de Economía</b> 017223, Universidad Nacional de Colombia (2019)",
    date: "2019-01-01",
    type: "working_paper",
    link: "https://ideas.repec.org/p/col/000176/017223.html",
    dataset: null
  },
  {
    id: 8,
    title: "La globalización como proceso sinérgico en la evolución del desarrollo humano y la educación",
    authors: "Cabra, N.",
    publication: "<b>Econografos Escuela de Economía</b> 017236, Universidad Nacional de Colombia (2019)",
    date: "2019-01-01",
    type: "working_paper",
    link: "https://ideas.repec.org/p/col/000176/017236.html",
    dataset: null
  },
  {
    id: 9,
    title: "Los polos de desarrollo de François Perroux en el modelo de regionalización para Colombia (1969-1972)",
    authors: "Cabra, N.",
    publication: "<b>Econografos - Escuela de Economía</b> 017392, Universidad Nacional de Colombia (2019)",
    date: "2019-01-01",
    type: "working_paper",
    link: "https://ideas.repec.org/p/col/000176/017392.html",
    dataset: null
  },
  {
    id: 10,
    title: "Del papel a la sustitución de cultivos ilícitos: análisis de la implementación del punto 4 del Acuerdo de paz en el departamento del Cauca",
    authors: "Cabra, N.",
    publication: "<b>Econografos - Escuela de Economía</b> 017437, Universidad Nacional de Colombia (2019)",
    date: "2019-01-01",
    type: "working_paper",
    link: "https://ideas.repec.org/p/col/000176/017437.html",
    dataset: null
  },
  {
    id: 11,
    title: "Organized Crime and Development",
    authors: "Sviatschi, M. M., Tobón, S., Cabra-Ruiz, N.",
    publication: "<b>VoxDevLit</b>, Volume 17, Issue 1 (2025)",
    date: "2025-01-01",
    type: "other",
    link: "https://voxdev.org/voxdevlit/organised-crime",
    dataset: null
  },
  {
    id: 12,
    title: "Justice Fair Play Initiative: The Key to Improving Justice Delivery in Colombia",
    authors: "Cabra-Ruiz, N. et al.",
    publication: "<b>Adrienne Arsht Latin American Center, Atlantic Council</b> (2024)",
    date: "2024-01-01",
    type: "other",
    link: "https://www.atlanticcouncil.org/in-depth-research-reports/report/justice-fair-play-initiative-the-key-to-improving-justice-delivery-in-colombia/",
    dataset: null
  },
  {
    id: 13,
    title: "Inclusive Economic Growth For Sustainable Peace? An evaluation of development mechanism and conservation efforts in post-conflict Colombia",
    authors: "Cabra-Ruiz, N. et al.",
    publication: "<b>U.S. National Academy of Sciences / USAID</b> (2023)",
    date: "2023-06-01",
    type: "other",
    link: "https://sites.nationalacademies.org/cs/groups/pgasite/documents/webpage/pga_380033.pdf",
    dataset: null
  },
  {
    id: 14,
    title: "The baseline for a performance evaluation of the Amazon Alive activity in Colombia",
    authors: "Cabra-Ruiz, N. et al.",
    publication: "<b>USAID/Colombia Monitoring, Evaluation and Learning Activity</b> (2023)",
    date: "2023-01-01",
    type: "other",
    link: null,
    dataset: null
  },
  {
    id: 15,
    title: "Organized Crime and Violence",
    authors: "Sviatschi, M. M., Tobón, S., Cabra-Ruiz, N.",
    publication: "<b>Annual Review of Economics</b>, Vol. 19 (2027). Forthcoming",
    date: "2027-01-01",
    type: "publication",
    link: null,
    dataset: null
  },
  {
    id: 16,
    title: "Firm Responses to Corporate Human Rights Controversies: An Awareness, Motivation, and Capability Perspective",
    authors: "Olsen, T. D., Rehbein, K., Cabra-Ruiz, N., Snelson-Powell, A., Westermann-Behaylo, M.",
    publication: "Under review",
    date: "2026-06-01",
    type: "working_paper",
    link: null,
    dataset: null
  },
  {
    id: 17,
    title: "The Colombian Politicians Archive: 1958-2022",
    authors: "Agudelo, J. F., Cabra-Ruiz, N., Torres, S.",
    publication: "<b>Documentos CEDE</b> 2026-54 (2026)",
    date: "2026-01-01",
    type: "working_paper",
    link: "https://ideas.repec.org/p/col/000089/023796.html",
    dataset: "https://datahub.uniandes.edu.co/dataset.xhtml?persistentId=doi:10.71590/TY2LEG",
    is_dataset: true
  },
  {
    id: 18,
    title: "Riqueza y desigualdad en Colombia, siglo XIX",
    authors: "Cabra-Ruiz, N., Robles-Baez, C.",
    publication: "Book chapter in M. I. Moraes & R. Almico (Eds.), <b>Colección Historia Económica de América Latina</b>, EdUFF / Hucitec. Forthcoming",
    date: "2026-03-01",
    type: "publication",
    link: null,
    dataset: null
  },
  {
    id: 19,
    title: "The Complex Link between Migration and Organized Crime in Latin America and the Caribbean",
    authors: "Vargas, J., Sviatschi, M. M., Cabra-Ruiz, N.",
    publication: "<b>Organized Against Crime Network</b>, Policy Document Series (2025)",
    date: "2025-06-01",
    type: "other",
    link: "https://ideas.repec.org/p/osf/socarx/p4b5w_v1.html",
    dataset: null
  }
];




let originalData = [...publications];
let currentData = [...publications];
let sortByTitle = false;
let activeFilter = null;


const iconByType = {
    publication: "book",
    working_paper: "edit_note",
    other: "content_copy"
};

var n_pubs = 0

function renderPublications(data) {
    const container = document.getElementById("publication-list");
    container.innerHTML = "";

    updateIcons()

    n_pubs = n_pubs + publications.length



    data.forEach(pub => {
        const wrapper = document.createElement("div");
        wrapper.className = "mdl-cell mdl-cell--12-col mdl-grid";

        wrapper.style = " padding: 10px; "

        const icon = activeFilter === "dataset" ? "storage" : (iconByType[pub.type] || "description");

        // Text links shown below each dataset: the data and its working paper
        const datasetLinks = [];
        if (pub.is_dataset && pub.dataset) datasetLinks.push(`<a href="${pub.dataset}" target="_blank">Dataset</a>`);
        if (pub.is_dataset && pub.link) datasetLinks.push(`<a href="${pub.link}" target="_blank">Working Paper</a>`);

        wrapper.innerHTML = `
            <div class="paper-container" data-date="${pub.date}">
                <div class="icon-wrapper">
                    <i class="material-icons icon">${icon}</i>
                </div>
                <div class="paper-content" style="box-shadow: 1px 1px gray; padding: 15px;">
                    <div class="paper-title">
                        <h4>
                            <a href="${pub.link || '#'}" target="_blank" style="text-decoration: none; color: inherit;">
                                ${pub.title}
                            </a>
                            ${pub.dataset ? `
                                <a href="${pub.dataset}" target="_blank" style="text-decoration: none; margin-right: -10px;">
                                    <button id="data_btt${pub.id+n_pubs}" class="action-button mdl-js-ripple-effect mdl-button mdl-js-button mdl-button--icon">
                                        <i class="material-icons">folder</i>
                                    </button>

                                    <div class="mdl-tooltip" for="data_btt${pub.id+n_pubs}">
                                        Download Dataset
                                    </div>

                                </a>` : ''}
                            ${pub.link ? `
                                <a href="${pub.link}" target="_blank" style="text-decoration: none">
                                    <button id="link_btt${pub.id+n_pubs}" class="action-button mdl-js-ripple-effect mdl-button mdl-js-button mdl-button--icon">
                                        <i class="material-icons">link</i>
                                    </button>

                                    <div class="mdl-tooltip" for="link_btt${pub.id+n_pubs}">
                                        Go to editor
                                    </div>
                                </a>` : ''}
                        </h4>
                    </div>
                    <div class="paper-meta">
                        <h5>${pub.authors}</h5>
                        <h5>${pub.publication}</h5>
                        ${datasetLinks.length ? `<h5>${datasetLinks.join(" | ")}</h5>` : ''}
                    </div>
                </div>
            </div>
        `;
        container.appendChild(wrapper);
    });
}

function updateIcons(){
    document.getElementById('all_icon').classList.remove('option_selected')
    document.getElementById('publications_icon').classList.remove('option_selected')
    document.getElementById('working_papers_icon').classList.remove('option_selected')
    document.getElementById('datasets_icon').classList.remove('option_selected')
    document.getElementById('others_icon').classList.remove('option_selected')
    document.getElementById('order_by').classList.remove('option_selected')

    if(sortByTitle){
        document.getElementById('order_by').classList.add('option_selected')
    }

    if(activeFilter=="publication")
        document.getElementById('publications_icon').classList.add('option_selected')
    else if(activeFilter=="working_paper")
        document.getElementById('working_papers_icon').classList.add('option_selected')
    else if(activeFilter=="dataset")
        document.getElementById('datasets_icon').classList.add('option_selected')
    else if(activeFilter=="other")
        document.getElementById('others_icon').classList.add('option_selected')
    else
        document.getElementById('all_icon').classList.add('option_selected')
}

function toggleSort() {
    sortByTitle = !sortByTitle;
    applyFiltersAndSorting();
}

function toggleFilter(type) {
    activeFilter = activeFilter === type ? null : type;
    applyFiltersAndSorting();
}

function showAll() {
    activeFilter = null;
    applyFiltersAndSorting();
}

function applyFiltersAndSorting() {
    currentData = [...originalData];

    if (activeFilter) {
        // Datasets also have a working paper, so they show up under both buttons
        currentData = currentData.filter(pub =>
            activeFilter === "dataset" ? pub.is_dataset : pub.type === activeFilter
        );
    }

    if (sortByTitle) {
        currentData.sort((a, b) => a.title.localeCompare(b.title));
    } else {
        currentData.sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    renderPublications(currentData);
}