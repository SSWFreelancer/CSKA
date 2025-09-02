document.addEventListener('DOMContentLoaded', function(){
	const formEls = document.querySelectorAll(".form input[required]");
	const formBtn = document.querySelector(".form__button");
	if (formEls && formBtn) {
		formEls.forEach(function (formEl) {
			formEl.addEventListener("input", function () {
				formEl.classList.remove("error");
				const hasValue = Array.from(formEls).some(function (el) {
					if (el.type === "checkbox" || el.type === "radio") {
						return el.checked;
					} else {
						return el.value.trim() !== "";
					}
				});
				formBtn.disabled = !hasValue;
			});
		});
	  }


	const reqForm = document.querySelectorAll(".form");
	if(reqForm){
		reqForm.forEach(function (reqForm) {
			reqForm.addEventListener("submit", function (event) {
			  	event.preventDefault();
				var allValid = true;
				formEls.forEach(function(element) {
					if (!validateElement(element)) {
						allValid = false;
					}
				});
				if(allValid){
					reqForm.classList.add('resp');
				}
		  	});
		});  	
	}
	
	function validateElement(element) {
		var elementType = element.getAttribute("type");
		if (elementType === "text") {
			if (element.value.trim() === "") {
				element.classList.add('error');
				return false;
			} else{
				element.classList.remove('error');
			}
		}
		if (elementType === "number") {
			const max = parseFloat(element.getAttribute("max"));
			const min = parseFloat(element.getAttribute("min"));
			if (element.value > max || element.value < min || element.value.trim() === "") {
				element.classList.add('error');
				return false;
			} else{
				element.classList.remove('error');
			}
		}
		else if (elementType === "checkbox") {
			if (!element.checked) {
				element.classList.add('error');
				return false;
			}
		}
		element.classList.remove('error');
		return true;
	}
});

