export async function getShortestFactFromLastPage(address = "https://catfact.ninja/facts") {
    const response = await fetch(address);
    const data = await response.json();
    
    const perPage = data.per_page;
    const total = data.total;
    const lastPage = Math.ceil(total / perPage);
    
    const secondQuery = await fetch(address + "?page=" + lastPage);
    const secondData = await secondQuery.json();
    const facts = secondData.data;
    facts.sort((factA, factB) => factA.length - factB.length);
    return facts[0].fact;
}