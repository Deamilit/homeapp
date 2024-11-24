<template lang="pug">
el-card.login-container(style="margin-top: 200px;")
  template(#header) Login
  el-form(
    :model='form' 
    :rules='rules'
    ref='loginFormRef'
  )
    el-form-item(label='Username' prop='username')
      el-input(v-model='form.username' placeholder="Username")
    el-form-item(label='Password' prop='password')
      el-input(
        v-model='form.password' 
        placeholder="Password"
        type="password"
        show-password
      )
    el-form-item 
      el-button(
        type="primary"
        v-loading.fullscreen.lock='loading'
        @click='submit(loginFormRef)'
      ) Submit
</template>

<script lang="ts" setup>
import type { FormRules, FormInstance } from 'element-plus';

definePageMeta({
  layout: 'empty',
  middleware: 'guest'
});

const { signIn } = useAuth();

const loginFormRef = ref<FormInstance>();

const loading = ref(false);

const login = async () => {
  loading.value = true;
  await signIn(
    { username: form.value.username, password: form.value.password },
    { callbackUrl: '/' }
  ).catch((ex) => ElMessage({ type: 'error', message: ex.toString() }));
  loading.value = false;
};

const { form, rules, submit } = useForm(login);

// Composables
function useForm(onSubmit: () => void) {
  interface LoginForm {
    username: string;
    password: string;
  }

  const form = ref<LoginForm>({
    username: '',
    password: '',
  });

  const rules = ref<FormRules<LoginForm>>({
    username: [{ required: true }],
    password: [{ required: true }],
  });

  const submit = async (formEl: FormInstance | undefined) => {
    if (!formEl) return;
    await formEl.validate((valid) => {
      if (valid) onSubmit();
    });
  };

  return { form, rules, submit };
}
</script>

<style lang="sass" scoped>
.login-container
  max-width: 400px
  width: 100%
  margin-left: auto
  margin-right: auto
</style>
  