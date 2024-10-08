// Product Variant Selector

// Product Variant Selector

class VariantSelects extends HTMLElement {
  constructor() {
    super();
    this.addEventListener('change', this.onVariantChange);
  }

  connectedCallback() {
    this.onVariantChange
  }

  onVariantChange() {
    this.updateOptions();
    this.updateMasterId();
    this.updatePriceNew();
    this.toggleAddButton(true, '', false);
    this.removeErrorMessage();

    if (!this.currentVariant.available) {
      this.toggleAddButton(true, '', true);
      this.updateBackInStock();
      this.setUnavailable();
    } else {
      this.updatePDPVariantImage();
      // this.updateMedia();
      this.updateURL();
      this.updateVariantInput();
      this.renderProductInfo();
      this.updateShareUrl();
      this.updateBackInStock();
      this.setAvailable();
    }
  }

  updatePDPVariantImage() {
    if (!this.currentVariant) return;
    if (!this.currentVariant.featured_media) return;
    // Desktop
    document.querySelector('.pdp-variant-image').querySelectorAll('img')[0].src = this.currentVariant.featured_image.src;
    // Mobile
    document.querySelector('.product-slider--wrap').querySelectorAll('.swiper-slide')[1].querySelector('img').src = this.currentVariant.featured_image.src;
    swiperProduct[0].slideTo(1);
    
    /*
    Hidde imagen when change variant.
    **/

    let showImages = false;
    const imagesDesktop = [...document.querySelector('.product--medias').querySelector('.max--768--hide').querySelectorAll('.pdp-image')];
    imagesDesktop.map( (item, index) => {
      if( this.currentVariant.title == "10 ML" ){
        if( index != 5 ){
          item.style.display = "none";
        } else {
          //item.style.display = "block";
        }
      } else {
        if( index == 5 ){
          item.style.display = "none";
        } else {
          item.style.display = "block";
        }
      }
      /*if(item.style.display == "none"){
        item.style.display = "block";
        showImages = true;
      } else {
        showImages = false;
      }*/
    } );

    window.scrollTo(0, 0);
    console.log("vari", this.currentVariant.title);
  }

  updateBackInStock() {
    if (!this.currentVariant) return;
    console.log(this.currentVariant);
    if(this.currentVariant.available) {
      document.querySelector('.klaviyo-bis-trigger').classList.add('hidden');
      if(document.querySelector('#addToCartButton')) {
        document.querySelector('#addToCartButton').classList.remove('hidden');
      }
    } else {
      document.querySelector('.klaviyo-bis-trigger').classList.remove('hidden');
      if(document.querySelector('#addToCartButton')) {
        document.querySelector('#addToCartButton').classList.add('hidden');
      }
    }
  }

  updateOptions() {
    this.options = Array.from(this.querySelectorAll('select'), (select) => select.value);
  }

  updateMasterId() {
    this.currentVariant = this.getVariantData().find((variant) => {
      return !variant.options.map((option, index) => {
        return this.options[index] === option;
      }).includes(false);
    });
  }

  // updateMedia() {
  //   if (!this.currentVariant) return;
  //   if (!this.currentVariant.featured_media) return;
  //   const currentImage = document.querySelector("[data-swiper-slide-index='0']").firstChild.nextSibling;
  //   const swiper = document.querySelector(".swiper-wrapper")
  //   const width = window.innerWidth
  //   swiper.style = width < 770 ? `transition-duration: 0ms; transform: translate3d(calc(-${width}px + 20px), 0px, 0px); height: 536px;` : width < 1330 ?
  //   `transition-duration: 0ms; transform: translate3d(calc(-${width}px / 2 + 20px), 0px, 0px); height: 536px;` : 
  //   `transition-duration: 0ms; transform: translate3d(-630px, 0px, 0px); height: 536px;`

  //   currentImage.src = this.currentVariant.featured_image.src
  
  // }

  updateURL() {
    if (!this.currentVariant || this.dataset.updateUrl === 'false') return;
    window.history.replaceState({ }, '', `${this.dataset.url}?variant=${this.currentVariant.id}`);
  }

  updateShareUrl() {
    const shareButton = document.getElementById(`Share-${this.dataset.section}`);
    if (!shareButton) return;
    shareButton.updateUrl(`${window.shopUrl}${this.dataset.url}?variant=${this.currentVariant.id}`);
  }

  updateVariantInput() {
    const productForms = document.querySelectorAll(`#product-form, #product-form-installment`);
    productForms.forEach((productForm) => {
      const input = productForm.querySelector('input[name="id"]');
      input.value = this.currentVariant.id;
      input.dispatchEvent(new Event('change', { bubbles: true }));
    });
  }

  removeErrorMessage() {
    const section = this.closest('section');
    if (!section) return;

    const productForm = section.querySelector('product-form');
    if (productForm) productForm.handleErrorMessage();
  }

  renderProductInfo() {
    fetch(`${this.dataset.url}?variant=${this.currentVariant.id}&section_id=${this.dataset.section}`)
    .then((response) => response.text())
    .then((responseText) => {
      const id = `price-${this.dataset.section}`;
      const html = new DOMParser().parseFromString(responseText, 'text/html')
      const destination = document.getElementById(id);
      const source = html.getElementById(id);

      if (source && destination) destination.innerHTML = source.innerHTML;

      const price = document.getElementById(`price-${this.dataset.section}`);

      if (price) price.classList.remove('visibility-hidden');
      this.toggleAddButton(!this.currentVariant.available, 'SoldOut' );
    });
  }
  updatePriceNew() {
    fetch(`${this.dataset.url}?variant=${this.currentVariant.id}&section_id=${this.dataset.section}`)
    .then((response) => response.text())
    .then((responseText) => {
      const id = `price-${this.dataset.section}`;
      const html = new DOMParser().parseFromString(responseText, 'text/html');
      const oldPrice = document.getElementById(id);
      const newPrice = html.getElementById(id);
      if(oldPrice && newPrice) oldPrice.innerHTML = newPrice.innerHTML;

      if(document.querySelector('#addToCartNotificationButton')) {
        document.querySelector(`#addToCartNotificationButton div#${id}`).innerHTML = newPrice.innerHTML;
      }
    });
  }
  toggleAddButton(disable = true, text, modifyClass = true) {
    const productForm = document.getElementById("#product-form");
    if (!productForm) return;
    const addButton = productForm.querySelector('[name="add"]');
    const addButtonText = productForm.querySelector('[name="add"] > span');

    if (!addButton) return;

    if (disable) {
      addButton.setAttribute('disabled', 'disabled');
      if (text) addButtonText.textContent = text;
    } else {
      addButton.removeAttribute('disabled');
      addButtonText.textContent = window.variantStrings.addToCart;
    }

    if (!modifyClass) return;
  }

  setUnavailable() {
    document.getElementById("product-form-contact").style.display = "block";
    const button = document.getElementById(`#product-form`);
    const addButton = document.getElementById('addToCartButton').setAttribute('disabled', 'disabled');
    const addButtonText = document.getElementById('addCartText').textContent = "SOLD OUT";
    if (!this.currentVariant || this.dataset.updateUrl === 'false') return;
    window.history.replaceState({ }, '', `${this.dataset.url}?variant=${this.currentVariant.id}`);
    if (!addButton) return;
    if (price) price.classList.add('visibility-hidden');
  }
  
  setAvailable(){
    document.getElementById("product-form-contact").style.display = "none";
    const button = document.getElementById(`#product-form`);
    const addButton = document.getElementById('addToCartButton').removeAttribute('disabled');;
    document.getElementById('addCartText').textContent = "ADD TO BAG";
    if (!addButton) return;
    if (price) price.classList.add('visibility-hidden');
  }

  getVariantData() {
    this.variantData = this.variantData || JSON.parse(this.querySelector('[type="application/json"]').textContent);
    return this.variantData;
  }
}

customElements.define('variant-selects', VariantSelects);

class VariantRadios extends VariantSelects {
  constructor() {
    super();
  }

  updateOptions() {
    const fieldsets = Array.from(this.querySelectorAll('fieldset'));
    this.options = fieldsets.map((fieldset) => {
      return Array.from(fieldset.querySelectorAll('input')).find((radio) => radio.checked).value;
    });
  }
}

customElements.define('variant-radios', VariantRadios);

class VariantSelector extends HTMLElement {
      constructor() {
        super();
        this.addEventListener("change", this.onVariantChange);
      }
      onVariantChange() {
        this.getSelectedOptions();
        this.getSelectedVariant();
        if(this.currentVariant) {
          this.updateURL();
          this.updateFormID();
          this.updatePrice();
        }
      }
      getSelectedOptions() {
        this.options = Array.from(this.querySelectorAll('select'), (select) => select.value);
        console.log(this.options);
      }
      getVariantJSON() {
        this.variantData = this.variantData || JSON.parse(this.querySelector('[type="application/json"]').textContent);
        return this.variantData;
      }
      getSelectedVariant() {
        this.currentVariant = this.getVariantJSON().find(
          (variant) => {
            const findings = !variant.options.map(
              (option, index) => {
                return this.options[index] === option;
              }
            ).includes(false);
            if(findings) return variant;
          }
        );
        console.log(this.currentVariant);
      }
      updateURL() {
        window.history.replaceState({}, '', `${this.dataset.url}?variant=${this.currentVariant.id}`);
      }
      updateFormID() {
        const form_input = document.querySelector("#product-form").querySelector('input[name="id"]');
        form_input.value = this.currentVariant.id;
      }
      updatePrice() {
        fetch(`${this.dataset.url}?variant=${this.currentVariant.id}&section_id=${this.dataset.section}`)
        .then((response) => response.text())
        .then((responseText) => {
          const id = `price-${this.dataset.section}`;
          const html = new DOMParser().parseFromString(responseText, 'text/html');
          const oldPrice = document.getElementById(id);
          const newPrice = html.getElementById(id);
          if(oldPrice && newPrice) oldPrice.innerHTML = newPrice.innerHTML;
        });
      }
    }
    customElements.define("variant-selector", VariantSelector);

// Quantity Selector


    var spins = document.getElementsByClassName("qty");
    for (var i = 0, len = spins.length; i < len; i++) {
      var spin = spins[i],
          span = spin.getElementsByTagName("span"),
          input = spin.getElementsByTagName("input")[0];

      input.onchange = function() {
        input.value = +input.value || 0;
      };
      span[0].onclick = function() {
        input.value = Math.max(1, input.value - 1);
      };
      span[1].onclick = function() {
        input.value -= -1;
      };
    }


    const swiperProduct = new Swiper('.swiper', {
      direction: 'horizontal',
      loop: true,
      autoHeight: true,

      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },

      navigation: {
        prevEl: '.swiper-button-prev',
        nextEl: '.swiper-button-next',
      }
    })

    document.querySelector('#addToCartButton')?.addEventListener("click", function (e) {
      var inputId = document.querySelector('form.shopify-product-form input[name="id"]').value;
      let formData = {
        'items': [{
          'id': inputId,
          'quantity': 1
        }]
      };
      fetch(window.Shopify.routes.root + 'cart/add.js', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      }).then(response => {
        const event = new CustomEvent('onChangeCartDrawer', {
          bubbles: true,
          detail: {}
        });
        document.dispatchEvent(event);
        return response.json();
      }).catch((error) => {
        console.error('Error:', error);
      });
     /* setTimeout(function () {
        document.querySelector('[data-cart-drawer-toggle="true"]').click();
        const event = new CustomEvent("onChangeCartDrawer", {
          bubbles: true,
          detail: {},
        });
        document.dispatchEvent(event);
      }, 3000);*/
    });