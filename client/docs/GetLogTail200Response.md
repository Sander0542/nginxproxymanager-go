# GetLogTail200Response

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Exists** | **bool** | False when the underlying log file does not exist yet | 
**Lines** | **[]string** |  | 
**Size** | **int64** | Size in bytes of the underlying log file | 
**Truncated** | **bool** | True when the file is larger than the maximum amount of data scanned per request | 

## Methods

### NewGetLogTail200Response

`func NewGetLogTail200Response(exists bool, lines []string, size int64, truncated bool, ) *GetLogTail200Response`

NewGetLogTail200Response instantiates a new GetLogTail200Response object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewGetLogTail200ResponseWithDefaults

`func NewGetLogTail200ResponseWithDefaults() *GetLogTail200Response`

NewGetLogTail200ResponseWithDefaults instantiates a new GetLogTail200Response object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetExists

`func (o *GetLogTail200Response) GetExists() bool`

GetExists returns the Exists field if non-nil, zero value otherwise.

### GetExistsOk

`func (o *GetLogTail200Response) GetExistsOk() (*bool, bool)`

GetExistsOk returns a tuple with the Exists field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetExists

`func (o *GetLogTail200Response) SetExists(v bool)`

SetExists sets Exists field to given value.


### GetLines

`func (o *GetLogTail200Response) GetLines() []string`

GetLines returns the Lines field if non-nil, zero value otherwise.

### GetLinesOk

`func (o *GetLogTail200Response) GetLinesOk() (*[]string, bool)`

GetLinesOk returns a tuple with the Lines field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetLines

`func (o *GetLogTail200Response) SetLines(v []string)`

SetLines sets Lines field to given value.


### GetSize

`func (o *GetLogTail200Response) GetSize() int64`

GetSize returns the Size field if non-nil, zero value otherwise.

### GetSizeOk

`func (o *GetLogTail200Response) GetSizeOk() (*int64, bool)`

GetSizeOk returns a tuple with the Size field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSize

`func (o *GetLogTail200Response) SetSize(v int64)`

SetSize sets Size field to given value.


### GetTruncated

`func (o *GetLogTail200Response) GetTruncated() bool`

GetTruncated returns the Truncated field if non-nil, zero value otherwise.

### GetTruncatedOk

`func (o *GetLogTail200Response) GetTruncatedOk() (*bool, bool)`

GetTruncatedOk returns a tuple with the Truncated field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetTruncated

`func (o *GetLogTail200Response) SetTruncated(v bool)`

SetTruncated sets Truncated field to given value.



[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


