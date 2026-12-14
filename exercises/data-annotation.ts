type Cell = { x: string; y: string; value: string };

function toGrid(map: Map<string, Cell>): string[][] {
  let maxX = -1;
  let maxY = -1;

  for (const { x, y } of map.values()) {
    maxX = Math.max(maxX, Number(x));
    maxY = Math.max(maxY, Number(y));
  }

  const grid = Array.from({ length: maxY + 1 }, () =>
    Array(maxX + 1).fill(" "),
  );

  for (const { x, y, value } of map.values()) {
    grid[maxY - Number(y)][Number(x)] = value;
  }

  return grid;
}

const createCharactersMap = (tableHtml: string) => {
  const characterMap = new Map();
  const table = document.createElement("template");
  table.innerHTML = tableHtml;
  table.content.querySelectorAll("tr").forEach((item) => {
    const spanValues: string[] = [];
    item.querySelectorAll("span").forEach((spanItem) => {
      spanValues.push(spanItem.innerHTML);
    });
    const coords = `${spanValues[0]}${spanValues[2]}`;
    characterMap.set(coords, {
      x: spanValues[0],
      y: spanValues[2],
      value: spanValues[1],
    });
  });

  characterMap.delete("x-coordinatey-coordinate");

  return characterMap;
};

const printSecretMessage = async (url: string) => {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Error fetching data");
    }

    const result = await response.text();
    const tableStart = result.indexOf("<table");
    const tableEnd = result.indexOf("</table>");
    const tableHtml = result.slice(tableStart, tableEnd);
    const characterMap = createCharactersMap(tableHtml);
    const gridArray = toGrid(characterMap);
    const message = gridArray.map((row) => row.join("")).join("\n");
    console.dir(message);
  } catch (error) {
    console.error(error);
  }
};

printSecretMessage(
  "https://docs.google.com/document/d/e/2PACX-1vTMOmshQe8YvaRXi6gEPKKlsC6UpFJSMAk4mQjLm_u1gmHdVVTaeh7nBNFBRlui0sTZ-snGwZM4DBCT/pub",
);

printSecretMessage(
  "https://docs.google.com/document/d/e/2PACX-1vSvM5gDlNvt7npYHhp_XfsJvuntUhq184By5xO_pA4b_gCWeXb6dM6ZxwN8rE6S4ghUsCj2VKR21oEP/pub",
);
