
export const state = {
    series: [],
    activeFilters: {
        search: "",
        genre: "",
        langue: ""
    }
};

export function setSeries(series) {
    state.series = series;
}

export function addSerie(serie) {
    state.series.unshift(serie);
    saveLocalSeries();
}

export function getLocalSeries() {
    return JSON.parse(localStorage.getItem("localSeries")) || [];
}

export function saveLocalSeries() {
    const localSeries = state.series.filter(serie => serie.isLocal);

    localStorage.setItem(
        "localSeries",
        JSON.stringify(localSeries)
    );
}
