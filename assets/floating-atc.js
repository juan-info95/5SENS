document.addEventListener("DOMContentLoaded", function () {
  class FloatingAtc extends HTMLElement {
    constructor() {
      super();
      this.shadow = this.attachShadow({ mode: "open" });
      this.container = document.createElement("div");
      this.mainBox = document.createElement("div");
      
    }

    connectedCallback() {
      this.render();

      const slot = this.shadow.querySelector('slot[name="conten"]');
      this.container = slot.assignedElements()[0];
      this.mainBox = this.container.querySelector(".floating-atc");
      const buttonAtc = this.container.querySelector(".floating-atc__button");
      const select = this.container.querySelector(".floating-atc__select");

      select?.addEventListener("change", this.onChangeVariant.bind(this));
      buttonAtc.addEventListener("click", this.onAddToCart.bind(this));

      window.addEventListener("scroll", this.onScrollDown.bind(this));
    }

    render() {
      let template = document.getElementById("floating-atc");
      if (!template) return;

      this.shadow.innerHTML = template.innerHTML;
    }

    onChangeVariant(event) {
      const options = event.target.options;
      const selected = options[event.target.options.selectedIndex];
      const price = this.container.querySelector(".floating-atc__price");
      const image = this.container.querySelector(".floating-atc__image");
      price.innerHTML = `<strong>${selected.dataset.price}</strong>`;
      image.setAttribute("src", selected.dataset.image);
    }

    onAddToCart() {
      const variantId = parseInt(
        this.container.querySelector(".floating-atc__select").value
      );

      fetch("/cart/add.js", {
        method: "POST", // *GET, POST, PUT, DELETE, etc.
        mode: "cors", // no-cors, *cors, same-origin
        cache: "no-cache", // *default, no-cache, reload, force-cache, only-if-cached
        credentials: "same-origin", // include, *same-origin, omit
        headers: {
          "Content-Type": "application/json",
          // 'Content-Type': 'application/x-www-form-urlencoded',
        },
        redirect: "follow", // manual, *follow, error
        referrerPolicy: "no-referrer", // no-referrer, *no-referrer-when-downgrade, origin, origin-when-cross-origin, same-origin, strict-origin, strict-origin-when-cross-origin, unsafe-url
        body: JSON.stringify({
          items: [
            {
              id: variantId,
              quantity: 1,
            },
          ],
        }), // body data type must match "Content-Type" header
      })
        .then((resp) => resp.json())
        .then((data) => {
          window.location.reload();
        })
        .catch((error) => {
          alert("Has been error: " + error?.message);
        });
    }

    onScrollDown(event) {
      const currentAddToCart = document.querySelector(".addToCartWrapper");
      const isVisible = this.isElementInViewPort(currentAddToCart);
      if (!isVisible) {
        this.mainBox.setAttribute("data-visible", "true");
      } else {
        this.mainBox.setAttribute("data-visible", "false");
      }
    }

    isElementInViewPort(element) {
      let rect = element.getBoundingClientRect();
      console.log("The bounding Rect of element is ", rect);
      // get the height of the window
      let viewPortBottom =
        window.innerHeight || document.documentElement.clientHeight;
      // get the width of the window
      let viewPortRight =
        window.innerWidth || document.documentElement.clientWidth;

      let isTopInViewPort = rect.top >= 0,
        isLeftInViewPort = rect.left >= 0,
        isBottomInViewPort = rect.bottom <= viewPortBottom,
        isRightInViewPort = rect.right <= viewPortRight;

      // check if element is completely visible inside the viewport
      return (
        isTopInViewPort &&
        isLeftInViewPort &&
        isBottomInViewPort &&
        isRightInViewPort
      );
    }
  }

  window.customElements.define("floating-atc", FloatingAtc);
});
