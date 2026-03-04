const ui = document.getElementById('ui');
let html = '';

// Generamos las 100 copias que cerrarán el contorno a la perfección
for (let i = 0; i < 100; i++) {
    html += `
    <div class="love" style="--i: ${i}">
        <div class="love_horizontal">
            <div class="love_vertical">
                <div class="love_word">I Love You</div>
            </div>
        </div>
    </div>`;
}

ui.innerHTML = html;