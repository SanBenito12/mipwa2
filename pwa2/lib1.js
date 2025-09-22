// lib1.js
// Utilidades para generar gráficos con QuickChart

(function (global) {
    'use strict';

    function buildChartUrl(chartConfig) {
        const encodedConfig = encodeURIComponent(JSON.stringify(chartConfig));
        return `https://quickchart.io/chart?c=${encodedConfig}`;
    }

    function renderQuickchartImage(target, chartConfig) {
        const element = typeof target === 'string' ? document.getElementById(target) : target;

        if (!element) {
            throw new Error('Elemento objetivo para QuickChart no encontrado.');
        }

        element.src = buildChartUrl(chartConfig);
    }

    global.renderQuickchartImage = renderQuickchartImage;
})(window);
