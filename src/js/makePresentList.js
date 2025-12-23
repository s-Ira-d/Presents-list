const makePresentList = (data) => {
  const list = document.getElementById("list");
  const newPresent = data
    .map(
      (pr) => `
        <li>
        <p>${pr.title}</p>
        <p>${pr.id}</p>
        </li>
        `
    )
    .join("");
  return (list.innerHTML = newPresents);
};
export default makePresentsList();
