# GetLogSources200Response

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Hosts** | [**GetLogSources200ResponseHosts**](GetLogSources200ResponseHosts.md) |  | 
**Letsencrypt** | [**GetLogSources200ResponseLetsencrypt**](GetLogSources200ResponseLetsencrypt.md) |  | 
**System** | [**GetLogSources200ResponseSystem**](GetLogSources200ResponseSystem.md) |  | 

## Methods

### NewGetLogSources200Response

`func NewGetLogSources200Response(hosts GetLogSources200ResponseHosts, letsencrypt GetLogSources200ResponseLetsencrypt, system GetLogSources200ResponseSystem, ) *GetLogSources200Response`

NewGetLogSources200Response instantiates a new GetLogSources200Response object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewGetLogSources200ResponseWithDefaults

`func NewGetLogSources200ResponseWithDefaults() *GetLogSources200Response`

NewGetLogSources200ResponseWithDefaults instantiates a new GetLogSources200Response object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetHosts

`func (o *GetLogSources200Response) GetHosts() GetLogSources200ResponseHosts`

GetHosts returns the Hosts field if non-nil, zero value otherwise.

### GetHostsOk

`func (o *GetLogSources200Response) GetHostsOk() (*GetLogSources200ResponseHosts, bool)`

GetHostsOk returns a tuple with the Hosts field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetHosts

`func (o *GetLogSources200Response) SetHosts(v GetLogSources200ResponseHosts)`

SetHosts sets Hosts field to given value.


### GetLetsencrypt

`func (o *GetLogSources200Response) GetLetsencrypt() GetLogSources200ResponseLetsencrypt`

GetLetsencrypt returns the Letsencrypt field if non-nil, zero value otherwise.

### GetLetsencryptOk

`func (o *GetLogSources200Response) GetLetsencryptOk() (*GetLogSources200ResponseLetsencrypt, bool)`

GetLetsencryptOk returns a tuple with the Letsencrypt field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetLetsencrypt

`func (o *GetLogSources200Response) SetLetsencrypt(v GetLogSources200ResponseLetsencrypt)`

SetLetsencrypt sets Letsencrypt field to given value.


### GetSystem

`func (o *GetLogSources200Response) GetSystem() GetLogSources200ResponseSystem`

GetSystem returns the System field if non-nil, zero value otherwise.

### GetSystemOk

`func (o *GetLogSources200Response) GetSystemOk() (*GetLogSources200ResponseSystem, bool)`

GetSystemOk returns a tuple with the System field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSystem

`func (o *GetLogSources200Response) SetSystem(v GetLogSources200ResponseSystem)`

SetSystem sets System field to given value.



[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


