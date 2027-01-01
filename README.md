# nginxproxymanager-go

Unofficial Go client library for the [Nginx Proxy Manager](https://nginxproxymanager.com/) API.

The client and its documentation are generated from the OpenAPI schema published by Nginx Proxy Manager. The repository also keeps the fetched schema and a generated Go package synchronized through GitHub Actions.

[![Tests](https://github.com/Sander0542/nginxproxymanager-go/actions/workflows/test.yml/badge.svg)](https://github.com/Sander0542/nginxproxymanager-go/actions/workflows/test.yml)
[![OpenAPI Client](https://github.com/Sander0542/nginxproxymanager-go/actions/workflows/openapi-client.yml/badge.svg)](https://github.com/Sander0542/nginxproxymanager-go/actions/workflows/openapi-client.yml)

## Requirements

- Go 1.23 or later
- A running Nginx Proxy Manager instance
- Access to the NPM API (normally `/api` on the management port)

## Installation

```sh
go get github.com/sander0542/nginxproxymanager-go/client
```

## Quick start

The generated package is named `nginxproxymanager` and is located in the `client` subdirectory.

```go
package main

import (
	"context"
	"fmt"
	"log"

	nginxproxymanager "github.com/sander0542/nginxproxymanager-go/client"
)

func main() {
	cfg := nginxproxymanager.NewConfiguration()
	cfg.Servers[0].URL = "http://localhost:81/api"

	client := nginxproxymanager.NewAPIClient(cfg)
	health, _, err := client.PublicAPI.Health(context.Background()).Execute()
	if err != nil {
		log.Fatal(err)
	}

	fmt.Printf("Status: %s\n", health.Status)
}
```

For installations that use HTTPS or expose the API through a different base URL, replace `cfg.Servers[0].URL` with the appropriate URL.

## Authentication

Most API operations require a JWT obtained from Nginx Proxy Manager. Pass the token through the request context using `ContextAccessToken`:

```go
ctx := context.WithValue(
	context.Background(),
	nginxproxymanager.ContextAccessToken,
	"your-jwt-token",
)

proxyHosts, _, err := client.ProxyHostsAPI.GetProxyHosts(ctx).Execute()
```

Obtain a token by calling `TokensAPI.RequestToken`. Its request model requires an email/identity and password:

```go
request := nginxproxymanager.NewRequestTokenRequest(
	"admin@example.com",
	"your-password",
)

result, _, err := client.TokensAPI.
	RequestToken(context.Background()).
	RequestTokenRequest(*request).
	Execute()
```

Do not commit credentials or tokens. Use environment variables or a secret manager in production applications.

## API documentation

The generated package documentation is available in [`client/README.md`](client/README.md). Endpoint-specific examples and model documentation are in [`client/docs/`](client/docs/).

The source OpenAPI schema is stored at [`docs/openapi.yaml`](docs/openapi.yaml).

## Repository structure

```text
.
├── client/                 Generated Go client package
├── docs/openapi.yaml       Fetched Nginx Proxy Manager OpenAPI schema
├── scripts/                Schema maintenance scripts
├── config.yaml             OpenAPI Generator configuration
└── package.json            Generation and release commands
```

## Development

Install Node.js dependencies:

```sh
npm ci
```

Fetch the live OpenAPI schema. By default, this expects Nginx Proxy Manager on `http://localhost:8081`:

```sh
npm run openapi:fetch
```

Set `OPENAPI_JSON_URL` to use another schema endpoint:

```sh
OPENAPI_JSON_URL=https://example.com/api/schema npm run openapi:fetch
```

Regenerate the Go client:

```sh
npm run client:generate
```

Validate the generated Go package:

```sh
cd client
go test ./...
```

## Releases

Releases are managed with semantic-release from changes on the `main` branch. Generated schema and client updates are also kept in sync by the repository's GitHub Actions workflows.

## Contributing

Contributions are welcome. Before submitting a pull request:

1. Make sure the OpenAPI schema is up to date.
2. Regenerate the Go client after changing the schema or generator configuration.
3. Run `go test ./...` from the `client` directory.
4. Commit the generated files together with the source changes.

## Nginx Proxy Manager

Nginx Proxy Manager documentation: https://nginxproxymanager.com/

This project provides a generated API client and is not an official Nginx Proxy Manager product.
