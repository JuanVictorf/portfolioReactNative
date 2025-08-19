# Portfólio React Native

Este é um aplicativo de portfólio desenvolvido em React Native utilizando Expo e React Navigation. O app apresenta informações de contato, links profissionais e habilidades.

## Funcionalidades

- Exibição de foto de perfil
- Links para LinkedIn, GitHub e e-mail
- Listagem de habilidades
- Navegação entre telas

## Estrutura do Projeto

```
portfolioreactnative/
├── App.tsx
├── src/
│   ├── screens/
│   │   ├── LinksScreen.tsx
│   │   └── SkillsScreen.tsx
│   └── types/
│       └── navigation.ts
├── assets/
│   └── fotoperfil.png
```

## Como rodar o projeto

1. **Clone o repositório:**
   ```bash
   git clone <url-do-repositorio>
   cd portfolioreactnative
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   # ou
   yarn
   ```

3. **Execute o projeto:**
   ```bash
   npm start
   ```

4. **Abra no emulador ou dispositivo físico usando o app Expo Go.**

## Tecnologias utilizadas

- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)
- [React Navigation](https://reactnavigation.org/)