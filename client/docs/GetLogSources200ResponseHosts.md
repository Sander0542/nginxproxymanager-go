# GetLogSources200ResponseHosts

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Dead** | [**[]GetLogSources200ResponseHostsDeadInner**](GetLogSources200ResponseHostsDeadInner.md) |  | 
**Proxy** | [**[]GetLogSources200ResponseHostsProxyInner**](GetLogSources200ResponseHostsProxyInner.md) |  | 
**Redirection** | [**[]GetLogSources200ResponseHostsProxyInner**](GetLogSources200ResponseHostsProxyInner.md) |  | 
**Stream** | [**[]GetLogSources200ResponseHostsProxyInner**](GetLogSources200ResponseHostsProxyInner.md) |  | 

## Methods

### NewGetLogSources200ResponseHosts

`func NewGetLogSources200ResponseHosts(dead []GetLogSources200ResponseHostsDeadInner, proxy []GetLogSources200ResponseHostsProxyInner, redirection []GetLogSources200ResponseHostsProxyInner, stream []GetLogSources200ResponseHostsProxyInner, ) *GetLogSources200ResponseHosts`

NewGetLogSources200ResponseHosts instantiates a new GetLogSources200ResponseHosts object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewGetLogSources200ResponseHostsWithDefaults

`func NewGetLogSources200ResponseHostsWithDefaults() *GetLogSources200ResponseHosts`

NewGetLogSources200ResponseHostsWithDefaults instantiates a new GetLogSources200ResponseHosts object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetDead

`func (o *GetLogSources200ResponseHosts) GetDead() []GetLogSources200ResponseHostsDeadInner`

GetDead returns the Dead field if non-nil, zero value otherwise.

### GetDeadOk

`func (o *GetLogSources200ResponseHosts) GetDeadOk() (*[]GetLogSources200ResponseHostsDeadInner, bool)`

GetDeadOk returns a tuple with the Dead field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDead

`func (o *GetLogSources200ResponseHosts) SetDead(v []GetLogSources200ResponseHostsDeadInner)`

SetDead sets Dead field to given value.


### GetProxy

`func (o *GetLogSources200ResponseHosts) GetProxy() []GetLogSources200ResponseHostsProxyInner`

GetProxy returns the Proxy field if non-nil, zero value otherwise.

### GetProxyOk

`func (o *GetLogSources200ResponseHosts) GetProxyOk() (*[]GetLogSources200ResponseHostsProxyInner, bool)`

GetProxyOk returns a tuple with the Proxy field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetProxy

`func (o *GetLogSources200ResponseHosts) SetProxy(v []GetLogSources200ResponseHostsProxyInner)`

SetProxy sets Proxy field to given value.


### GetRedirection

`func (o *GetLogSources200ResponseHosts) GetRedirection() []GetLogSources200ResponseHostsProxyInner`

GetRedirection returns the Redirection field if non-nil, zero value otherwise.

### GetRedirectionOk

`func (o *GetLogSources200ResponseHosts) GetRedirectionOk() (*[]GetLogSources200ResponseHostsProxyInner, bool)`

GetRedirectionOk returns a tuple with the Redirection field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetRedirection

`func (o *GetLogSources200ResponseHosts) SetRedirection(v []GetLogSources200ResponseHostsProxyInner)`

SetRedirection sets Redirection field to given value.


### GetStream

`func (o *GetLogSources200ResponseHosts) GetStream() []GetLogSources200ResponseHostsProxyInner`

GetStream returns the Stream field if non-nil, zero value otherwise.

### GetStreamOk

`func (o *GetLogSources200ResponseHosts) GetStreamOk() (*[]GetLogSources200ResponseHostsProxyInner, bool)`

GetStreamOk returns a tuple with the Stream field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStream

`func (o *GetLogSources200ResponseHosts) SetStream(v []GetLogSources200ResponseHostsProxyInner)`

SetStream sets Stream field to given value.



[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


