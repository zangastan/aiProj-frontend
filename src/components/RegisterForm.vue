<template>
  <div class="container">
    <h1 class="title">Register</h1>

    <div class="form">
      <input type="text" placeholder="Username" v-model="form.username" />

      <input type="email" placeholder="name@domain.com" v-model="form.email" />

      <input type="password" placeholder="Confirm Password" v-model="form.confirmPassword" />

      <input type="password" placeholder="password" v-model="form.password" />

      <input type="number" placeholder="Monthly income (optional)" v-model="form.income" />

      <button class="register-btn" @click="submitForm">
        Register
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: "RegisterForm",
  data() {
    return {
      form: {
        username: "",
        email: "",
        confirmPassword: "",
        password: "",
        income: "",
      },
    };
  },
  methods: {
    submitForm() {
      console.log("Form Data:", this.form);
      alert("Registered!");
    },
  },
};
</script>

<style scoped>
.container {
  background: #f3c87b; /* Light brown background */
  min-height: 100vh;
  padding: 40px 20px;
  text-align: center;
  position: relative;
}

/* Title */
.title {
  font-size: 40px;
  font-weight: bold;
  margin-top: 40px;
  color: #6b4b2f;
}

/* Form field styling */
.form input {
  width: 100%;
  max-width: 350px;
  padding: 18px;
  margin: 12px auto;
  border-radius: 18px;
  border: 2px solid #a67c52;
  background: #f4d9aa;
  color: #6b4b2f;
  font-size: 16px;
  outline: none;
  display: block;
}

.form input::placeholder {
  color: #b58f6c;
}

/* Register button */
.register-btn {
  width: 100%;
  max-width: 350px;
  padding: 18px;
  margin-top: 18px;
  background: #8b6538;
  color: white;
  border: none;
  border-radius: 18px;
  font-size: 18px;
  cursor: pointer;
  transition: 0.3s;
}

.register-btn:hover {
  opacity: 0.8;
}

/* Decorative circles bottom */
.container::before,
.container::after {
  content: "";
  position: absolute;
  border-radius: 50%;
  z-index: 0;
}

.container::before {
  width: 300px;
  height: 300px;
  background: #ffee70;
  bottom: -50px;
  left: -40px;
}

.container::after {
  width: 350px;
  height: 350px;
  background: #ffde9f;
  bottom: -80px;
  right: -60px;
}
</style>
