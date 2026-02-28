const fs = require("fs");
const mammoth = require("mammoth");
const TurndownService = require("turndown");
// Читаем файл .docx
const docxFilePath = "ЛАБОРАТОРНАЯ РАБОТА.docx";

fs.readFile(docxFilePath, (err, data) => {
	if (err) {
		console.error("Ошибка при чтении файла:", err);
		return;
	}

	// Конвертируем .docx в HTML
	mammoth
		.convertToHtml({ buffer: data })
		.then((result) => {
			const html = result.value;
			console.log("Конвертированный HTML:");

			// Опционально: сохранить HTML в файл
			fs.writeFile("output.html", html, (err) => {
				if (err) {
					console.error("Ошибка при записи HTML в файл:", err);
				} else {
					console.log("HTML сохранён в output.html");
				}
			});

			const turndownService = new TurndownService();
			const markdown = turndownService.turndown(html);
			fs.writeFile("output1.md", markdown, (err) => {
				if (err) {
					console.error("Ошибка при записи MD в файл:", err);
				} else {
					console.log("HTML сохранён в output1.md");
				}
			});

			// Здесь можно добавить код для преобразования HTML в Markdown
		})
		.catch((err) => {
			console.error("Ошибка конвертации:", err);
		});
});
