
class Button {
  constructor(text, border, color, background) {
    this.text = text;
    this.border = border;
    this.color = color;
    this.background = background;
  }

  render() {
    const btn = document.createElement("button");
    btn.innerText = this.text;
    btn.style.border = this.border;
    btn.style.color = this.color;
    btn.style.background = this.background;
    btn.style.padding = "10px 20px";
    btn.style.margin = "5px";
    btn.style.cursor = "pointer";

    btn.addEventListener("click", () => {
      console.log(`Кнопка "${this.text}" натиснута. Колір кнопки - ${this.background}`);
    });

    document.body.appendChild(btn);
    this.element = btn;
  }
}

class RoundedButton extends Button {
  constructor(text, border, color, background, borderRadius) {
    super(text, border, color, background);
    this.borderRadius = borderRadius;
  }

  render() {
    super.render();
    this.element.style.borderRadius = this.borderRadius;
  }

  dropShadow() {
    this.element.addEventListener("mouseover", () => {
      this.element.style.boxShadow = "2px 4px 8px rgba(0,0,0,0.3)";
    });
    this.element.addEventListener("mouseout", () => {
      this.element.style.boxShadow = "none";
    });
  }
}

const btn1 = new Button("Звичайна 1", "2px solid black", "white", "green");
const btn2 = new Button("Звичайна 2", "1px solid gray", "black", "orange");
const btn3 = new Button("Звичайна 3", "3px dashed red", "yellow", "purple");

btn1.render();
btn2.render();
btn3.render();

const rbtn1 = new RoundedButton("Округлена 1", "2px solid black", "white", "blue", "15px");
const rbtn2 = new RoundedButton("Округлена 2", "1px solid gray", "black", "pink", "25px");
const rbtn3 = new RoundedButton("Округлена 3", "3px solid blue", "white", "red", "50px");

rbtn1.render();
rbtn1.dropShadow();

rbtn2.render();
rbtn2.dropShadow();

rbtn3.render();
rbtn3.dropShadow();
