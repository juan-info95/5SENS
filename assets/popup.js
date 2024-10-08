document.addEventListener("DOMContentLoaded", function(){


  let popups = [...document.querySelectorAll('.popup')];

  console.log(popups);

  if(popups.length == 0) return;

  popups.map( (item) => {
    const close = item.querySelector('.popup__close');
    console.log(close);
    close.addEventListener('click', (e) => {
      
      item.setAttribute('data-visible', false);
    });
  } );

  window.addEventListener("klaviyoForms", function(e) {
    if(e.detail.type == "submit"){
      localStorage.setItem("custom-popup-klaviyo", JSON.stringify({
        id: e.detail.formId,
        isSubmit: true
      }));
    }
  });

});


document.addEventListener("DOMContentLoaded", function(){ 
  setTimeout(function(){
    if(localStorage.getItem('custom-popup-variant')){
      localStorage.removeItem("custom-popup-variant");
    }

    //const variant_a = document.querySelector('.popup[data-variant="variant-a"]');
    const variant_b = document.querySelector('.popup[data-variant="variant-b"]');
    localStorage.setItem("custom-popup-variant", "variant-b");
    
    if(!localStorage.getItem('custom-popup-klaviyo')){
      variant_b.setAttribute('data-visible', true);
    }

  }, 1200);
});

window.addEventListener("klaviyoForms", function(e) {
  console.log("evento", e );
  if(e.detail.type == "stepSubmit" && e.detail.formId == "Xx2xdS"){
    let urlNew = "https://cdn.shopify.com/s/files/1/0551/4025/3809/files/Artboard_11_2.png?v=1678384300";
    let variant_b = document.querySelector('.popup[data-variant="variant-b"]');
    
    if(!variant_b) return;
    
    let popup__body = variant_b.querySelector('.popup__body');
    console.log(popup__body);
    
    popup__body.style.backgroundImage = urlNew;
    
  }

  if(e.detail.type == "close"){
    let popups = [...document.querySelectorAll('.popup')];
    popups.map( (item) => item.setAttribute('data-visible', false));
  }
});