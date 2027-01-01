# \LogsAPI

All URIs are relative to *http://localhost/api*

Method | HTTP request | Description
------------- | ------------- | -------------
[**GetLogSources**](LogsAPI.md#GetLogSources) | **Get** /logs/sources | Get available log sources
[**GetLogTail**](LogsAPI.md#GetLogTail) | **Get** /logs/tail | Get the last N lines of a log source



## GetLogSources

> GetLogSources200Response GetLogSources(ctx).Execute()

Get available log sources

### Example

```go
package main

import (
	"context"
	"fmt"
	"os"
	openapiclient "github.com/sander0542/nginxproxymanager-go"
)

func main() {

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.LogsAPI.GetLogSources(context.Background()).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `LogsAPI.GetLogSources``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `GetLogSources`: GetLogSources200Response
	fmt.Fprintf(os.Stdout, "Response from `LogsAPI.GetLogSources`: %v\n", resp)
}
```

### Path Parameters

This endpoint does not need any parameter.

### Other Parameters

Other parameters are passed through a pointer to a apiGetLogSourcesRequest struct via the builder pattern


### Return type

[**GetLogSources200Response**](GetLogSources200Response.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## GetLogTail

> GetLogTail200Response GetLogTail(ctx).Type_(type_).HostType(hostType).HostId(hostId).Channel(channel).Lines(lines).Level(level).Search(search).Execute()

Get the last N lines of a log source

### Example

```go
package main

import (
	"context"
	"fmt"
	"os"
	openapiclient "github.com/sander0542/nginxproxymanager-go"
)

func main() {
	type_ := "type__example" // string | Which log source to read
	hostType := "hostType_example" // string | Required when type=host (optional)
	hostId := int64(56) // int64 | Required when type=host (optional)
	channel := "channel_example" // string | Required when type=host - which log file to read (not to be confused with host_type=stream) (optional)
	lines := int64(56) // int64 | Number of lines to return from the end of the file (optional) (default to 200)
	level := "level_example" // string | Only applicable to type=system (optional)
	search := "search_example" // string | Case-insensitive plain-text search (optional)

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.LogsAPI.GetLogTail(context.Background()).Type_(type_).HostType(hostType).HostId(hostId).Channel(channel).Lines(lines).Level(level).Search(search).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `LogsAPI.GetLogTail``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `GetLogTail`: GetLogTail200Response
	fmt.Fprintf(os.Stdout, "Response from `LogsAPI.GetLogTail`: %v\n", resp)
}
```

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiGetLogTailRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **type_** | **string** | Which log source to read | 
 **hostType** | **string** | Required when type&#x3D;host | 
 **hostId** | **int64** | Required when type&#x3D;host | 
 **channel** | **string** | Required when type&#x3D;host - which log file to read (not to be confused with host_type&#x3D;stream) | 
 **lines** | **int64** | Number of lines to return from the end of the file | [default to 200]
 **level** | **string** | Only applicable to type&#x3D;system | 
 **search** | **string** | Case-insensitive plain-text search | 

### Return type

[**GetLogTail200Response**](GetLogTail200Response.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)

