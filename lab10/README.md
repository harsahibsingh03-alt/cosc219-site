# COSC 219 — Lab 10

Fetch resolves with a response on HTTP 404, so response.ok must be checked before parsing the body.

jQuery .text() inserts literal text safely, whereas .html() parses markup and must not be used for untrusted server data.


Open index.html and check.html with Live Server. Use the data source selector and Load to test each outcome. Stop Live Server while index.html remains open and click Load to test the connection error.
