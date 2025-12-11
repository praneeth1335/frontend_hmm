import api from "./api";

export const exportService = {
  exportJSON: async () => {
    const response = await api.get("/export/json", {
      responseType: "blob",
    });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `kiss-counter-${Date.now()}.json`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  },

  exportExcel: async () => {
    const response = await api.get("/export/excel", {
      responseType: "blob",
    });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `kiss-counter-export-${Date.now()}.xlsx`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  },

  exportPDF: async () => {
    const response = await api.get("/export/pdf", {
      responseType: "blob",
    });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `kiss-counter-report-${Date.now()}.pdf`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  },
};
