# CreateCertificate201Response

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**CreatedOn** | **string** | Date and time of creation | [readonly] 
**DomainNames** | **[]string** | Domain Names separated by a comma | 
**ExpiresOn** | **string** | Date and time of expiration | [readonly] 
**Id** | **int64** | Unique identifier | [readonly] 
**Meta** | [**CreateCertificateRequestMeta**](CreateCertificateRequestMeta.md) |  | 
**ModifiedOn** | **string** | Date and time of last update | [readonly] 
**NiceName** | **string** | Nice Name for the custom certificate | 
**Owner** | Pointer to [**GetAuditLogs200ResponseInnerUser**](GetAuditLogs200ResponseInnerUser.md) |  | [optional] 
**OwnerUserId** | **int64** | User ID | 
**Provider** | **string** |  | 

## Methods

### NewCreateCertificate201Response

`func NewCreateCertificate201Response(createdOn string, domainNames []string, expiresOn string, id int64, meta CreateCertificateRequestMeta, modifiedOn string, niceName string, ownerUserId int64, provider string, ) *CreateCertificate201Response`

NewCreateCertificate201Response instantiates a new CreateCertificate201Response object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewCreateCertificate201ResponseWithDefaults

`func NewCreateCertificate201ResponseWithDefaults() *CreateCertificate201Response`

NewCreateCertificate201ResponseWithDefaults instantiates a new CreateCertificate201Response object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetCreatedOn

`func (o *CreateCertificate201Response) GetCreatedOn() string`

GetCreatedOn returns the CreatedOn field if non-nil, zero value otherwise.

### GetCreatedOnOk

`func (o *CreateCertificate201Response) GetCreatedOnOk() (*string, bool)`

GetCreatedOnOk returns a tuple with the CreatedOn field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCreatedOn

`func (o *CreateCertificate201Response) SetCreatedOn(v string)`

SetCreatedOn sets CreatedOn field to given value.


### GetDomainNames

`func (o *CreateCertificate201Response) GetDomainNames() []string`

GetDomainNames returns the DomainNames field if non-nil, zero value otherwise.

### GetDomainNamesOk

`func (o *CreateCertificate201Response) GetDomainNamesOk() (*[]string, bool)`

GetDomainNamesOk returns a tuple with the DomainNames field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDomainNames

`func (o *CreateCertificate201Response) SetDomainNames(v []string)`

SetDomainNames sets DomainNames field to given value.


### GetExpiresOn

`func (o *CreateCertificate201Response) GetExpiresOn() string`

GetExpiresOn returns the ExpiresOn field if non-nil, zero value otherwise.

### GetExpiresOnOk

`func (o *CreateCertificate201Response) GetExpiresOnOk() (*string, bool)`

GetExpiresOnOk returns a tuple with the ExpiresOn field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetExpiresOn

`func (o *CreateCertificate201Response) SetExpiresOn(v string)`

SetExpiresOn sets ExpiresOn field to given value.


### GetId

`func (o *CreateCertificate201Response) GetId() int64`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *CreateCertificate201Response) GetIdOk() (*int64, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *CreateCertificate201Response) SetId(v int64)`

SetId sets Id field to given value.


### GetMeta

`func (o *CreateCertificate201Response) GetMeta() CreateCertificateRequestMeta`

GetMeta returns the Meta field if non-nil, zero value otherwise.

### GetMetaOk

`func (o *CreateCertificate201Response) GetMetaOk() (*CreateCertificateRequestMeta, bool)`

GetMetaOk returns a tuple with the Meta field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMeta

`func (o *CreateCertificate201Response) SetMeta(v CreateCertificateRequestMeta)`

SetMeta sets Meta field to given value.


### GetModifiedOn

`func (o *CreateCertificate201Response) GetModifiedOn() string`

GetModifiedOn returns the ModifiedOn field if non-nil, zero value otherwise.

### GetModifiedOnOk

`func (o *CreateCertificate201Response) GetModifiedOnOk() (*string, bool)`

GetModifiedOnOk returns a tuple with the ModifiedOn field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetModifiedOn

`func (o *CreateCertificate201Response) SetModifiedOn(v string)`

SetModifiedOn sets ModifiedOn field to given value.


### GetNiceName

`func (o *CreateCertificate201Response) GetNiceName() string`

GetNiceName returns the NiceName field if non-nil, zero value otherwise.

### GetNiceNameOk

`func (o *CreateCertificate201Response) GetNiceNameOk() (*string, bool)`

GetNiceNameOk returns a tuple with the NiceName field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetNiceName

`func (o *CreateCertificate201Response) SetNiceName(v string)`

SetNiceName sets NiceName field to given value.


### GetOwner

`func (o *CreateCertificate201Response) GetOwner() GetAuditLogs200ResponseInnerUser`

GetOwner returns the Owner field if non-nil, zero value otherwise.

### GetOwnerOk

`func (o *CreateCertificate201Response) GetOwnerOk() (*GetAuditLogs200ResponseInnerUser, bool)`

GetOwnerOk returns a tuple with the Owner field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetOwner

`func (o *CreateCertificate201Response) SetOwner(v GetAuditLogs200ResponseInnerUser)`

SetOwner sets Owner field to given value.

### HasOwner

`func (o *CreateCertificate201Response) HasOwner() bool`

HasOwner returns a boolean if a field has been set.

### GetOwnerUserId

`func (o *CreateCertificate201Response) GetOwnerUserId() int64`

GetOwnerUserId returns the OwnerUserId field if non-nil, zero value otherwise.

### GetOwnerUserIdOk

`func (o *CreateCertificate201Response) GetOwnerUserIdOk() (*int64, bool)`

GetOwnerUserIdOk returns a tuple with the OwnerUserId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetOwnerUserId

`func (o *CreateCertificate201Response) SetOwnerUserId(v int64)`

SetOwnerUserId sets OwnerUserId field to given value.


### GetProvider

`func (o *CreateCertificate201Response) GetProvider() string`

GetProvider returns the Provider field if non-nil, zero value otherwise.

### GetProviderOk

`func (o *CreateCertificate201Response) GetProviderOk() (*string, bool)`

GetProviderOk returns a tuple with the Provider field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetProvider

`func (o *CreateCertificate201Response) SetProvider(v string)`

SetProvider sets Provider field to given value.



[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


