# Health200ResponseVersion

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Extra** | Pointer to **string** | Pre-release suffix, empty for a normal release | [optional] 
**Major** | [**Health200ResponseVersionMajor**](Health200ResponseVersionMajor.md) |  | 
**Minor** | [**Health200ResponseVersionMajor**](Health200ResponseVersionMajor.md) |  | 
**Revision** | [**Health200ResponseVersionMajor**](Health200ResponseVersionMajor.md) |  | 

## Methods

### NewHealth200ResponseVersion

`func NewHealth200ResponseVersion(major Health200ResponseVersionMajor, minor Health200ResponseVersionMajor, revision Health200ResponseVersionMajor, ) *Health200ResponseVersion`

NewHealth200ResponseVersion instantiates a new Health200ResponseVersion object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewHealth200ResponseVersionWithDefaults

`func NewHealth200ResponseVersionWithDefaults() *Health200ResponseVersion`

NewHealth200ResponseVersionWithDefaults instantiates a new Health200ResponseVersion object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetExtra

`func (o *Health200ResponseVersion) GetExtra() string`

GetExtra returns the Extra field if non-nil, zero value otherwise.

### GetExtraOk

`func (o *Health200ResponseVersion) GetExtraOk() (*string, bool)`

GetExtraOk returns a tuple with the Extra field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetExtra

`func (o *Health200ResponseVersion) SetExtra(v string)`

SetExtra sets Extra field to given value.

### HasExtra

`func (o *Health200ResponseVersion) HasExtra() bool`

HasExtra returns a boolean if a field has been set.

### GetMajor

`func (o *Health200ResponseVersion) GetMajor() Health200ResponseVersionMajor`

GetMajor returns the Major field if non-nil, zero value otherwise.

### GetMajorOk

`func (o *Health200ResponseVersion) GetMajorOk() (*Health200ResponseVersionMajor, bool)`

GetMajorOk returns a tuple with the Major field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMajor

`func (o *Health200ResponseVersion) SetMajor(v Health200ResponseVersionMajor)`

SetMajor sets Major field to given value.


### GetMinor

`func (o *Health200ResponseVersion) GetMinor() Health200ResponseVersionMajor`

GetMinor returns the Minor field if non-nil, zero value otherwise.

### GetMinorOk

`func (o *Health200ResponseVersion) GetMinorOk() (*Health200ResponseVersionMajor, bool)`

GetMinorOk returns a tuple with the Minor field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMinor

`func (o *Health200ResponseVersion) SetMinor(v Health200ResponseVersionMajor)`

SetMinor sets Minor field to given value.


### GetRevision

`func (o *Health200ResponseVersion) GetRevision() Health200ResponseVersionMajor`

GetRevision returns the Revision field if non-nil, zero value otherwise.

### GetRevisionOk

`func (o *Health200ResponseVersion) GetRevisionOk() (*Health200ResponseVersionMajor, bool)`

GetRevisionOk returns a tuple with the Revision field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetRevision

`func (o *Health200ResponseVersion) SetRevision(v Health200ResponseVersionMajor)`

SetRevision sets Revision field to given value.



[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


