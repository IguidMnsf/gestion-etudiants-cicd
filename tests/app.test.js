const { validateStudent } = require("../app");

describe("Validation des donnees d'un etudiant", () => {
  test("accepte un etudiant avec des donnees valides", () => {
    const result = validateStudent("Sara Amrani", "sara@example.com");
    expect(result.valid).toBe(true);
  });

  test("refuse un nom vide", () => {
    const result = validateStudent("", "sara@example.com");
    expect(result.valid).toBe(false);
  });

  test("refuse un e-mail incorrect", () => {
    const invalidEmail = "sara-example" + ".com";
    const result = validateStudent("Sara", invalidEmail);
    expect(result.valid).toBe(false);
  });

  test("accepte les espaces autour des valeurs", () => {
    const result = validateStudent(" Sara ", " sara@example.com ");
    expect(result.valid).toBe(true);
  });
});
