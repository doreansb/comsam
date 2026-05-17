<?php
require_once __DIR__ . '/App.php';

function renderMain(array $formData = [], bool $submitted = false): void {
    renderApp($formData, $submitted);
}
