/**
 * Types for the typed fetch client.
 *
 * They consume a `paths` interface in the shape that OpenAPI generators
 * traditionally emit: `paths[url][method]` is an operation object with
 * `parameters`, `requestBody` and `responses`. `OperationFromHeyApi`
 * converts the per-operation types that `@hey-api/openapi-ts` generates into
 * that shape.
 */

export type HttpMethod =
  | "get"
  | "put"
  | "post"
  | "delete"
  | "options"
  | "head"
  | "patch";

/** Paths (urls) of `Paths` that have an operation for `Method`. */
export type PathsWithMethod<Paths, Method extends HttpMethod> = {
  [Url in keyof Paths]: Paths[Url] extends { [M in Method]: unknown }
    ? Url
    : never;
}[keyof Paths];

/** The operation object of `Paths[Url][Method]`. */
export type Operation<
  Paths,
  Url extends keyof Paths,
  Method extends HttpMethod,
> = Paths[Url] extends { [M in Method]: infer Op } ? Op : never;

type ParamName = "query" | "path";

type Param<Op, Name extends ParamName> = Op extends { parameters: infer P }
  ? Name extends keyof P
    ? NonNullable<P[Name]>
    : never
  : never;

type ParamIsRequired<Op, Name extends ParamName> = Op extends {
  parameters: infer P;
}
  ? Name extends keyof P
    ? Record<never, never> extends Pick<P, Name>
      ? false
      : true
    : false
  : false;

type ParamInit<Op, Name extends ParamName> = [Param<Op, Name>] extends [never]
  ? unknown
  : ParamIsRequired<Op, Name> extends true
    ? { [N in Name]: Param<Op, Name> }
    : { [N in Name]?: Param<Op, Name> };

type RequestBody<Op> = Op extends { requestBody?: infer B }
  ? B extends { content: infer C }
    ? C[keyof C]
    : never
  : never;

type BodyIsRequired<Op> = Op extends { requestBody: { content: unknown } }
  ? true
  : false;

type BodyInit<Op> = [RequestBody<Op>] extends [never]
  ? unknown
  : BodyIsRequired<Op> extends true
    ? { body: RequestBody<Op> }
    : { body?: RequestBody<Op> };

type ParamsRequired<Op> =
  | ParamIsRequired<Op, "query">
  | ParamIsRequired<Op, "path"> extends false
  ? false
  : true;

type ParamsObject<Op> = ParamInit<Op, "query"> & ParamInit<Op, "path">;

/** Header values; `undefined` and `null` values are skipped. */
export type HeadersInput =
  | HeadersInit
  | Record<string, string | number | boolean | null | undefined>;

export interface BaseRequestInit {
  /** Extra request headers, merged over the client's default headers. */
  headers?: HeadersInput;
  /** Abort signal for the request. */
  signal?: AbortSignal;
}

/** The second argument of a request: `{ params, body, headers, signal }`. */
export type RequestInitFor<Op> = BaseRequestInit &
  ([keyof ParamsObject<Op>] extends [never]
    ? unknown
    : ParamsRequired<Op> extends true
      ? { params: ParamsObject<Op> }
      : { params?: ParamsObject<Op> }) &
  BodyInit<Op>;

/** Make the init argument required when the operation needs path params or a body. */
export type InitParam<Op> =
  ParamsRequired<Op> extends true
    ? [init: RequestInitFor<Op>]
    : BodyIsRequired<Op> extends true
      ? [init: RequestInitFor<Op>]
      : [init?: RequestInitFor<Op>];

type Content<R> = R extends { content: infer C } ? C[keyof C] : undefined;

type StatusIsSuccess<K> = K extends number | string
  ? `${K}` extends `2${string}`
    ? true
    : false
  : false;

/** Body of the 2xx responses. */
export type SuccessData<Op> = Op extends { responses: infer R }
  ? {
      [K in keyof R]: StatusIsSuccess<K> extends true ? Content<R[K]> : never;
    }[keyof R]
  : never;

/** Body of the non-2xx responses (including `default`). */
export type ErrorData<Op> = Op extends { responses: infer R }
  ? {
      [K in keyof R]: StatusIsSuccess<K> extends true ? never : Content<R[K]>;
    }[keyof R]
  : never;

/** Resolved value of a request: either `data` or `error`, plus the raw `response`. */
export type FetchResponse<Op> =
  | { data: SuccessData<Op>; error?: never; response: Response }
  | { data?: never; error: ErrorData<Op>; response: Response };

export type MethodFn<Paths, Method extends HttpMethod> = <
  Url extends PathsWithMethod<Paths, Method> & keyof Paths,
>(
  url: Url,
  ...init: InitParam<Operation<Paths, Url, Method>>
) => Promise<FetchResponse<Operation<Paths, Url, Method>>>;

export interface ClientOptions {
  /** Prepended to every request path, e.g. `https://api.example.com/v1`. */
  baseUrl?: string;
  /** Headers sent with every request. */
  headers?: HeadersInput;
  /** Custom `fetch`, defaults to the global one. */
  fetch?: typeof globalThis.fetch;
}

export interface Client<Paths> {
  GET: MethodFn<Paths, "get">;
  PUT: MethodFn<Paths, "put">;
  POST: MethodFn<Paths, "post">;
  DELETE: MethodFn<Paths, "delete">;
  OPTIONS: MethodFn<Paths, "options">;
  HEAD: MethodFn<Paths, "head">;
  PATCH: MethodFn<Paths, "patch">;
}

type JsonContent<T> = { content: { "application/json": T } };

type ResponsesFor<R> = [R] extends [never]
  ? unknown
  : { [K in keyof R]: JsonContent<R[K]> };

type Keep<D, Keys extends string> = Pick<D, Extract<keyof D, Keys>>;

type RequestBodyFor<Data> = Data extends { body?: infer B }
  ? [NonNullable<B>] extends [never]
    ? { requestBody?: never }
    : Record<never, never> extends Pick<Data, "body">
      ? { requestBody?: JsonContent<NonNullable<B>> }
      : { requestBody: JsonContent<B> }
  : { requestBody?: never };

/**
 * Converts the types that `@hey-api/openapi-ts` generates for one operation
 * (`<Name>Data`, `<Name>Responses`, `<Name>Errors`) into an operation object
 * for `paths`.
 */
export type OperationFromHeyApi<Data, Responses, Errors> = {
  parameters: Keep<Data, "query" | "path"> & {
    header?: never;
    cookie?: never;
  };
  responses: ResponsesFor<Responses> & ResponsesFor<Errors>;
} & RequestBodyFor<Data>;
