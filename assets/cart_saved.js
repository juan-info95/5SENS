document.addEventListener("DOMContentLoaded", async function () {
    const cartSavedContainer = document.querySelector(".cart-saved");

    const getCookie = (name) => {
        var cookies = document.cookie.split(';');
        for (var i = 0; i < cookies.length; i++) {
            var cookie = cookies[i].trim();
            if (cookie.indexOf(name + '=') == 0) {
                return cookie.substring(name.length + 1);
            }
        }
        return null;
    }

    const deleteCookie = (name) => {
        var expiration = new Date(Date.now() - 1);
        document.cookie = name + '=; expires=' + expiration.toUTCString() + '; path=/';
    }

    const createCookie = () => {
        var expiration = new Date(Date.now() + 4 * 60 * 60 * 1000);
        //var expiration = new Date(Date.now() +  60 * 1000);
        document.cookie = "cart_saved=true; expires=" + expiration.toUTCString() + "; path=/";
    }

    const getCurrentCart = async () => {
        fetch('/cart.json')
            .then(response => response.json())
            .then(cart => {
                if (cart.item_count > 0) {
                    const cookieCart = getCookie("cart_saved")
                    
                    if (!cookieCart) { 
                        cartSavedContainer.classList.add("open")
                        createCookie();
                    }
                } else {
                    deleteCookie("cart_saved")
                }
            })
            .catch(error => console.log(error))
    }

    cartSavedContainer.onclick = ({target}) => {
        if(target.classList.contains("close")) {
            cartSavedContainer.classList.remove("open");
        }
    }

    await getCurrentCart()
})