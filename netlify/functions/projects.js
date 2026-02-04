exports.handler = async () => {
  return {
    statusCode: 200,
    body: JSON.stringify([
      { id: 1, title: "Game RPG", tech: "HTML, CSS, JS" },
      { id: 2, title: "Portfolio", tech: "React + Node" }
    ])
  };
};
