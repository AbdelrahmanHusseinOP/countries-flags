# CountriesFlags

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.2.

## Data source

All country data MUST come from the [Countries GraphQL API](https://countries.trevorblades.com/graphql) only.

- MUST NOT add external data sources (for example flag image CDNs or REST Countries).
- MUST NOT derive, invent, or substitute values the API does not return (for example a top-level domain built from the country code, or "border countries" built from the continent list).
- MUST display values exactly as the API returns them. MUST NOT reformat them with custom pipes or helpers (for example adding `+` to `phone`).
- MUST NOT relabel an API field as a different concept (for example `awsRegion` as "Sub Region"). If a design field has no API equivalent, leave it out.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
