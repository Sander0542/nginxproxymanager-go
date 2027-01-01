# CreateCertificateRequestMeta

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Certificate** | Pointer to **string** |  | [optional] 
**CertificateKey** | Pointer to **string** |  | [optional] 
**DnsChallenge** | Pointer to **bool** |  | [optional] 
**DnsProvider** | Pointer to **string** |  | [optional] 
**DnsProviderCredentials** | Pointer to **string** |  | [optional] 
**KeyType** | Pointer to **string** | &#x60;rsa&#x60; is the same as &#x60;rsa2048&#x60; and &#x60;ecdsa&#x60; is the same as &#x60;ecdsa256&#x60; | [optional] [default to "rsa"]
**LetsencryptCertificate** | Pointer to **map[string]interface{}** |  | [optional] 
**PropagationSeconds** | Pointer to **int64** |  | [optional] 

## Methods

### NewCreateCertificateRequestMeta

`func NewCreateCertificateRequestMeta() *CreateCertificateRequestMeta`

NewCreateCertificateRequestMeta instantiates a new CreateCertificateRequestMeta object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewCreateCertificateRequestMetaWithDefaults

`func NewCreateCertificateRequestMetaWithDefaults() *CreateCertificateRequestMeta`

NewCreateCertificateRequestMetaWithDefaults instantiates a new CreateCertificateRequestMeta object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetCertificate

`func (o *CreateCertificateRequestMeta) GetCertificate() string`

GetCertificate returns the Certificate field if non-nil, zero value otherwise.

### GetCertificateOk

`func (o *CreateCertificateRequestMeta) GetCertificateOk() (*string, bool)`

GetCertificateOk returns a tuple with the Certificate field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCertificate

`func (o *CreateCertificateRequestMeta) SetCertificate(v string)`

SetCertificate sets Certificate field to given value.

### HasCertificate

`func (o *CreateCertificateRequestMeta) HasCertificate() bool`

HasCertificate returns a boolean if a field has been set.

### GetCertificateKey

`func (o *CreateCertificateRequestMeta) GetCertificateKey() string`

GetCertificateKey returns the CertificateKey field if non-nil, zero value otherwise.

### GetCertificateKeyOk

`func (o *CreateCertificateRequestMeta) GetCertificateKeyOk() (*string, bool)`

GetCertificateKeyOk returns a tuple with the CertificateKey field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCertificateKey

`func (o *CreateCertificateRequestMeta) SetCertificateKey(v string)`

SetCertificateKey sets CertificateKey field to given value.

### HasCertificateKey

`func (o *CreateCertificateRequestMeta) HasCertificateKey() bool`

HasCertificateKey returns a boolean if a field has been set.

### GetDnsChallenge

`func (o *CreateCertificateRequestMeta) GetDnsChallenge() bool`

GetDnsChallenge returns the DnsChallenge field if non-nil, zero value otherwise.

### GetDnsChallengeOk

`func (o *CreateCertificateRequestMeta) GetDnsChallengeOk() (*bool, bool)`

GetDnsChallengeOk returns a tuple with the DnsChallenge field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDnsChallenge

`func (o *CreateCertificateRequestMeta) SetDnsChallenge(v bool)`

SetDnsChallenge sets DnsChallenge field to given value.

### HasDnsChallenge

`func (o *CreateCertificateRequestMeta) HasDnsChallenge() bool`

HasDnsChallenge returns a boolean if a field has been set.

### GetDnsProvider

`func (o *CreateCertificateRequestMeta) GetDnsProvider() string`

GetDnsProvider returns the DnsProvider field if non-nil, zero value otherwise.

### GetDnsProviderOk

`func (o *CreateCertificateRequestMeta) GetDnsProviderOk() (*string, bool)`

GetDnsProviderOk returns a tuple with the DnsProvider field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDnsProvider

`func (o *CreateCertificateRequestMeta) SetDnsProvider(v string)`

SetDnsProvider sets DnsProvider field to given value.

### HasDnsProvider

`func (o *CreateCertificateRequestMeta) HasDnsProvider() bool`

HasDnsProvider returns a boolean if a field has been set.

### GetDnsProviderCredentials

`func (o *CreateCertificateRequestMeta) GetDnsProviderCredentials() string`

GetDnsProviderCredentials returns the DnsProviderCredentials field if non-nil, zero value otherwise.

### GetDnsProviderCredentialsOk

`func (o *CreateCertificateRequestMeta) GetDnsProviderCredentialsOk() (*string, bool)`

GetDnsProviderCredentialsOk returns a tuple with the DnsProviderCredentials field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDnsProviderCredentials

`func (o *CreateCertificateRequestMeta) SetDnsProviderCredentials(v string)`

SetDnsProviderCredentials sets DnsProviderCredentials field to given value.

### HasDnsProviderCredentials

`func (o *CreateCertificateRequestMeta) HasDnsProviderCredentials() bool`

HasDnsProviderCredentials returns a boolean if a field has been set.

### GetKeyType

`func (o *CreateCertificateRequestMeta) GetKeyType() string`

GetKeyType returns the KeyType field if non-nil, zero value otherwise.

### GetKeyTypeOk

`func (o *CreateCertificateRequestMeta) GetKeyTypeOk() (*string, bool)`

GetKeyTypeOk returns a tuple with the KeyType field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetKeyType

`func (o *CreateCertificateRequestMeta) SetKeyType(v string)`

SetKeyType sets KeyType field to given value.

### HasKeyType

`func (o *CreateCertificateRequestMeta) HasKeyType() bool`

HasKeyType returns a boolean if a field has been set.

### GetLetsencryptCertificate

`func (o *CreateCertificateRequestMeta) GetLetsencryptCertificate() map[string]interface{}`

GetLetsencryptCertificate returns the LetsencryptCertificate field if non-nil, zero value otherwise.

### GetLetsencryptCertificateOk

`func (o *CreateCertificateRequestMeta) GetLetsencryptCertificateOk() (*map[string]interface{}, bool)`

GetLetsencryptCertificateOk returns a tuple with the LetsencryptCertificate field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetLetsencryptCertificate

`func (o *CreateCertificateRequestMeta) SetLetsencryptCertificate(v map[string]interface{})`

SetLetsencryptCertificate sets LetsencryptCertificate field to given value.

### HasLetsencryptCertificate

`func (o *CreateCertificateRequestMeta) HasLetsencryptCertificate() bool`

HasLetsencryptCertificate returns a boolean if a field has been set.

### GetPropagationSeconds

`func (o *CreateCertificateRequestMeta) GetPropagationSeconds() int64`

GetPropagationSeconds returns the PropagationSeconds field if non-nil, zero value otherwise.

### GetPropagationSecondsOk

`func (o *CreateCertificateRequestMeta) GetPropagationSecondsOk() (*int64, bool)`

GetPropagationSecondsOk returns a tuple with the PropagationSeconds field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetPropagationSeconds

`func (o *CreateCertificateRequestMeta) SetPropagationSeconds(v int64)`

SetPropagationSeconds sets PropagationSeconds field to given value.

### HasPropagationSeconds

`func (o *CreateCertificateRequestMeta) HasPropagationSeconds() bool`

HasPropagationSeconds returns a boolean if a field has been set.


[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


