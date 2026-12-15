# Go

## Language server

`gopls`. Ensure `gopls` is installed. If it is not available, stop immediately, and tell the user.

## Checks

Prefer Moonrepo (if present in the project) first, then the project's own commands first, then the
narrowest Go command that answers the question:

```sh
go build ./...
go vet ./...
go test ./...
golangci-lint run
```

`gopls check <files>` reports diagnostics. `gopls definition`, `gopls references`, and
`gopls symbols` answer symbol questions when grep is not enough.

When a command fails, report the exact command and the relevant output.
