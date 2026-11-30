# Лабораторна №5, варіант 2
Код з лабораторної №4; підставлено endpoint Formspree, перевірку YOUR_FORM_ID залишено.
Розпакувати у нову папку. Створити порожній публічний GitHub-репозиторій lab5 без README.
У терміналі кореневої папки:
```sh
git init
git add .
git commit -m "Initial deployment of CV"
git branch -M main
git remote add origin https://github.com/USERNAME/lab5.git
git push -u origin main
```
Замінити USERNAME своїм логіном.
Vercel: імпортувати один репозиторій двічі. HTML: Other, root lab_2, без build, output .; React: Vite, root lab_2_react, npm run build, dist.
Після першого розгортання змінити у lab_2/styles.css колір шапки #164e63 на #155e75 (денний режим), git add lab_2/styles.css, git commit -m "Update resume header color", git push.
Перевірити автоматичне оновлення, заповнити звіт. Не публікувати персональні контакти без згоди власника; за потреби замінити їх перед git push.
