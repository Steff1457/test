import chalk from 'chalk';
import { getShortestFactFromLastPage } from "./src/main.js";

const ADDRESS = "https://catfact.ninja/facts";
const fact = await getShortestFactFromLastPage(ADDRESS);
console.log(chalk.bgGreen(fact));

