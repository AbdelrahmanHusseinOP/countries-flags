/* eslint-disable */
import * as types from './graphql';
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  query GetCountries {\n    countries {\n      code\n      name\n      capital\n      emoji\n      currency\n      phone\n      continent {\n        code\n        name\n      }\n    }\n  }\n": typeof types.GetCountriesDocument,
    "\n  query GetCountry($code: ID!) {\n    country(code: $code) {\n      code\n      name\n      native\n      capital\n      emoji\n      currency\n      phone\n      languages {\n        code\n        name\n      }\n      continent {\n        code\n        name\n      }\n    }\n  }\n": typeof types.GetCountryDocument,
    "\n  query GetContinents {\n    continents {\n      code\n      name\n    }\n  }\n": typeof types.GetContinentsDocument,
};
const documents: Documents = {
    "\n  query GetCountries {\n    countries {\n      code\n      name\n      capital\n      emoji\n      currency\n      phone\n      continent {\n        code\n        name\n      }\n    }\n  }\n": types.GetCountriesDocument,
    "\n  query GetCountry($code: ID!) {\n    country(code: $code) {\n      code\n      name\n      native\n      capital\n      emoji\n      currency\n      phone\n      languages {\n        code\n        name\n      }\n      continent {\n        code\n        name\n      }\n    }\n  }\n": types.GetCountryDocument,
    "\n  query GetContinents {\n    continents {\n      code\n      name\n    }\n  }\n": types.GetContinentsDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetCountries {\n    countries {\n      code\n      name\n      capital\n      emoji\n      currency\n      phone\n      continent {\n        code\n        name\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetCountries {\n    countries {\n      code\n      name\n      capital\n      emoji\n      currency\n      phone\n      continent {\n        code\n        name\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetCountry($code: ID!) {\n    country(code: $code) {\n      code\n      name\n      native\n      capital\n      emoji\n      currency\n      phone\n      languages {\n        code\n        name\n      }\n      continent {\n        code\n        name\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetCountry($code: ID!) {\n    country(code: $code) {\n      code\n      name\n      native\n      capital\n      emoji\n      currency\n      phone\n      languages {\n        code\n        name\n      }\n      continent {\n        code\n        name\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetContinents {\n    continents {\n      code\n      name\n    }\n  }\n"): (typeof documents)["\n  query GetContinents {\n    continents {\n      code\n      name\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;