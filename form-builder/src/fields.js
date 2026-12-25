export const TYPES = { text: "Text Input", textarea: "Textarea", dropdown: "Dropdown" };

let nextId = 1;
export const createField = (type) => ({
  id: nextId++,
  type,
  label: TYPES[type],
  placeholder: "",
  options: "Seçenek 1, Seçenek 2",
});
