export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        onix: "#0A0A0C",
        grafite: "#141418",
        ouro: { DEFAULT: "#D4AF37", claro: "#F3CF65", escuro: "#AA7C11" },
        cobre: "#B87333",
        marfim: "#F5F2EB",
      },
      fontFamily: {
        titulo: ['"Playfair Display"', "Georgia", "serif"],
        texto: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        letreiro: ["Limelight", '"Playfair Display"', "serif"],
      },
    },
  },
};
