document.getElementById("userForm").addEventListener("submit", function(e) {
      e.preventDefault();
      
      let user = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        dob: document.getElementById("dob").value,
        mobile: document.getElementById("mobile").value,
        location: document.getElementById("location").value,
        education: document.getElementById("education").value,
        password: document.getElementById("password").value
      };

      let users = JSON.parse(localStorage.getItem("users")) || [];
      users.push(user);
      localStorage.setItem("users", JSON.stringify(users));

      alert("User Registered Successfully!");
      this.reset();
    });

    
    function getData() {
      let name = document.getElementById("loginName").value;
      let password = document.getElementById("loginPassword").value;

      let users = JSON.parse(localStorage.getItem("users")) || [];
      let user = users.find(u => u.name === name && u.password === password);

      if (user) {
        document.getElementById("output").innerText =
          `Name: ${user.name}
Email: ${user.email}
DOB: ${user.dob}
Mobile: ${user.mobile}
Location: ${user.location}
Education: ${user.education}`;
      } else {
        document.getElementById("output").innerText = "User not found or wrong password!";
      }
    }