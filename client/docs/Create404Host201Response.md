# Create404Host201Response

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**AdvancedConfig** | **string** |  | 
**Certificate** | Pointer to [**GetDeadHosts200ResponseInnerCertificate**](GetDeadHosts200ResponseInnerCertificate.md) |  | [optional] 
**CertificateId** | [**Create404HostRequestCertificateId**](Create404HostRequestCertificateId.md) |  | 
**CreatedOn** | **string** | Date and time of creation | [readonly] 
**DomainNames** | **[]string** | Domain Names separated by a comma | 
**Enabled** | **bool** | Is Enabled | 
**HstsEnabled** | **bool** | Is HSTS Enabled | 
**HstsSubdomains** | **bool** | Is HSTS applicable to all subdomains | 
**Http2Support** | **bool** | HTTP2 Protocol Support | 
**Id** | **int64** | Unique identifier | [readonly] 
**Meta** | **map[string]interface{}** |  | 
**ModifiedOn** | **string** | Date and time of last update | [readonly] 
**Owner** | Pointer to [**GetAuditLogs200ResponseInnerUser**](GetAuditLogs200ResponseInnerUser.md) |  | [optional] 
**OwnerUserId** | **int64** | User ID | 
**SslForced** | **bool** | Is SSL Forced | 

## Methods

### NewCreate404Host201Response

`func NewCreate404Host201Response(advancedConfig string, certificateId Create404HostRequestCertificateId, createdOn string, domainNames []string, enabled bool, hstsEnabled bool, hstsSubdomains bool, http2Support bool, id int64, meta map[string]interface{}, modifiedOn string, ownerUserId int64, sslForced bool, ) *Create404Host201Response`

NewCreate404Host201Response instantiates a new Create404Host201Response object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewCreate404Host201ResponseWithDefaults

`func NewCreate404Host201ResponseWithDefaults() *Create404Host201Response`

NewCreate404Host201ResponseWithDefaults instantiates a new Create404Host201Response object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetAdvancedConfig

`func (o *Create404Host201Response) GetAdvancedConfig() string`

GetAdvancedConfig returns the AdvancedConfig field if non-nil, zero value otherwise.

### GetAdvancedConfigOk

`func (o *Create404Host201Response) GetAdvancedConfigOk() (*string, bool)`

GetAdvancedConfigOk returns a tuple with the AdvancedConfig field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAdvancedConfig

`func (o *Create404Host201Response) SetAdvancedConfig(v string)`

SetAdvancedConfig sets AdvancedConfig field to given value.


### GetCertificate

`func (o *Create404Host201Response) GetCertificate() GetDeadHosts200ResponseInnerCertificate`

GetCertificate returns the Certificate field if non-nil, zero value otherwise.

### GetCertificateOk

`func (o *Create404Host201Response) GetCertificateOk() (*GetDeadHosts200ResponseInnerCertificate, bool)`

GetCertificateOk returns a tuple with the Certificate field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCertificate

`func (o *Create404Host201Response) SetCertificate(v GetDeadHosts200ResponseInnerCertificate)`

SetCertificate sets Certificate field to given value.

### HasCertificate

`func (o *Create404Host201Response) HasCertificate() bool`

HasCertificate returns a boolean if a field has been set.

### GetCertificateId

`func (o *Create404Host201Response) GetCertificateId() Create404HostRequestCertificateId`

GetCertificateId returns the CertificateId field if non-nil, zero value otherwise.

### GetCertificateIdOk

`func (o *Create404Host201Response) GetCertificateIdOk() (*Create404HostRequestCertificateId, bool)`

GetCertificateIdOk returns a tuple with the CertificateId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCertificateId

`func (o *Create404Host201Response) SetCertificateId(v Create404HostRequestCertificateId)`

SetCertificateId sets CertificateId field to given value.


### GetCreatedOn

`func (o *Create404Host201Response) GetCreatedOn() string`

GetCreatedOn returns the CreatedOn field if non-nil, zero value otherwise.

### GetCreatedOnOk

`func (o *Create404Host201Response) GetCreatedOnOk() (*string, bool)`

GetCreatedOnOk returns a tuple with the CreatedOn field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCreatedOn

`func (o *Create404Host201Response) SetCreatedOn(v string)`

SetCreatedOn sets CreatedOn field to given value.


### GetDomainNames

`func (o *Create404Host201Response) GetDomainNames() []string`

GetDomainNames returns the DomainNames field if non-nil, zero value otherwise.

### GetDomainNamesOk

`func (o *Create404Host201Response) GetDomainNamesOk() (*[]string, bool)`

GetDomainNamesOk returns a tuple with the DomainNames field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDomainNames

`func (o *Create404Host201Response) SetDomainNames(v []string)`

SetDomainNames sets DomainNames field to given value.


### GetEnabled

`func (o *Create404Host201Response) GetEnabled() bool`

GetEnabled returns the Enabled field if non-nil, zero value otherwise.

### GetEnabledOk

`func (o *Create404Host201Response) GetEnabledOk() (*bool, bool)`

GetEnabledOk returns a tuple with the Enabled field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetEnabled

`func (o *Create404Host201Response) SetEnabled(v bool)`

SetEnabled sets Enabled field to given value.


### GetHstsEnabled

`func (o *Create404Host201Response) GetHstsEnabled() bool`

GetHstsEnabled returns the HstsEnabled field if non-nil, zero value otherwise.

### GetHstsEnabledOk

`func (o *Create404Host201Response) GetHstsEnabledOk() (*bool, bool)`

GetHstsEnabledOk returns a tuple with the HstsEnabled field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetHstsEnabled

`func (o *Create404Host201Response) SetHstsEnabled(v bool)`

SetHstsEnabled sets HstsEnabled field to given value.


### GetHstsSubdomains

`func (o *Create404Host201Response) GetHstsSubdomains() bool`

GetHstsSubdomains returns the HstsSubdomains field if non-nil, zero value otherwise.

### GetHstsSubdomainsOk

`func (o *Create404Host201Response) GetHstsSubdomainsOk() (*bool, bool)`

GetHstsSubdomainsOk returns a tuple with the HstsSubdomains field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetHstsSubdomains

`func (o *Create404Host201Response) SetHstsSubdomains(v bool)`

SetHstsSubdomains sets HstsSubdomains field to given value.


### GetHttp2Support

`func (o *Create404Host201Response) GetHttp2Support() bool`

GetHttp2Support returns the Http2Support field if non-nil, zero value otherwise.

### GetHttp2SupportOk

`func (o *Create404Host201Response) GetHttp2SupportOk() (*bool, bool)`

GetHttp2SupportOk returns a tuple with the Http2Support field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetHttp2Support

`func (o *Create404Host201Response) SetHttp2Support(v bool)`

SetHttp2Support sets Http2Support field to given value.


### GetId

`func (o *Create404Host201Response) GetId() int64`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *Create404Host201Response) GetIdOk() (*int64, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *Create404Host201Response) SetId(v int64)`

SetId sets Id field to given value.


### GetMeta

`func (o *Create404Host201Response) GetMeta() map[string]interface{}`

GetMeta returns the Meta field if non-nil, zero value otherwise.

### GetMetaOk

`func (o *Create404Host201Response) GetMetaOk() (*map[string]interface{}, bool)`

GetMetaOk returns a tuple with the Meta field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMeta

`func (o *Create404Host201Response) SetMeta(v map[string]interface{})`

SetMeta sets Meta field to given value.


### GetModifiedOn

`func (o *Create404Host201Response) GetModifiedOn() string`

GetModifiedOn returns the ModifiedOn field if non-nil, zero value otherwise.

### GetModifiedOnOk

`func (o *Create404Host201Response) GetModifiedOnOk() (*string, bool)`

GetModifiedOnOk returns a tuple with the ModifiedOn field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetModifiedOn

`func (o *Create404Host201Response) SetModifiedOn(v string)`

SetModifiedOn sets ModifiedOn field to given value.


### GetOwner

`func (o *Create404Host201Response) GetOwner() GetAuditLogs200ResponseInnerUser`

GetOwner returns the Owner field if non-nil, zero value otherwise.

### GetOwnerOk

`func (o *Create404Host201Response) GetOwnerOk() (*GetAuditLogs200ResponseInnerUser, bool)`

GetOwnerOk returns a tuple with the Owner field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetOwner

`func (o *Create404Host201Response) SetOwner(v GetAuditLogs200ResponseInnerUser)`

SetOwner sets Owner field to given value.

### HasOwner

`func (o *Create404Host201Response) HasOwner() bool`

HasOwner returns a boolean if a field has been set.

### GetOwnerUserId

`func (o *Create404Host201Response) GetOwnerUserId() int64`

GetOwnerUserId returns the OwnerUserId field if non-nil, zero value otherwise.

### GetOwnerUserIdOk

`func (o *Create404Host201Response) GetOwnerUserIdOk() (*int64, bool)`

GetOwnerUserIdOk returns a tuple with the OwnerUserId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetOwnerUserId

`func (o *Create404Host201Response) SetOwnerUserId(v int64)`

SetOwnerUserId sets OwnerUserId field to given value.


### GetSslForced

`func (o *Create404Host201Response) GetSslForced() bool`

GetSslForced returns the SslForced field if non-nil, zero value otherwise.

### GetSslForcedOk

`func (o *Create404Host201Response) GetSslForcedOk() (*bool, bool)`

GetSslForcedOk returns a tuple with the SslForced field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSslForced

`func (o *Create404Host201Response) SetSslForced(v bool)`

SetSslForced sets SslForced field to given value.



[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


