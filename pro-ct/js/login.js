// ✅ Create a new GSAP timeline for the login animation
const tl = gsap.timeline();

// ✅ Set initial states for the container and its children for the intro animation
gsap.set(".container", {
  opacity: 0,
  scaleY: 0.01,
  y: 100,
  transformOrigin: "bottom"
});
gsap.set(".container h2, .container input, .container button", {
  opacity: 0
});

// ✅ Animate the container to fade in, scale up, and move up smoothly
tl.to(".container", {
  duration: 0.6,
  opacity: 1,
  y: 0,
  scaleY: 1,
  ease: "power2.out"
});

// ✅ Add a slight delay and then add the 'floating' class for any floating effect
tl.add(() => {
  document.querySelector(".container").classList.add("floating");
}, "+=0.1");

// ✅ Animate the heading to appear
tl.to(".container h2", {
  opacity: 1,
  duration: 0.6,
  ease: "sine.out"
});

// ✅ Animate inputs to appear one after the other
tl.to(".container input", {
  opacity: 1,
  duration: 0.5,
  ease: "sine.out",
  stagger: 0.2
});

// ✅ Animate the login button to appear
tl.to(".container button", {
  opacity: 1,
  duration: 0.6,
  ease: "sine.out"
});

// ✅ Handle the login process when user submits credentials
function login() {
  // ✅ Get the input values and trim whitespace
  const user = document.getElementById('username').value.trim();
  const pass = document.getElementById('password').value.trim();

  // ✅ Validate: show alert if empty
  if (!user || !pass) {
    alert("Please enter username and password");
    return;
  }

  // ✅ Store login info in localStorage
  localStorage.setItem("username", user);
  localStorage.setItem("loggedIn", "true");

  // ✅ Redirect to homepage after login
  window.location.href = "index.html";
}
