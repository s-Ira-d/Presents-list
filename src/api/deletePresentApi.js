export const deletePresentApi = async (id) => {
  fetch(`${id}`, {
    method: "DELETE",
  }).then();
};
