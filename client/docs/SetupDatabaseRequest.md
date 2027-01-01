# SetupDatabaseRequest

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Driver** | **string** |  | 
**Host** | Pointer to **string** |  | [optional] 
**Name** | Pointer to **string** |  | [optional] 
**Password** | Pointer to **string** |  | [optional] 
**Port** | Pointer to **int64** |  | [optional] 
**Ssl** | Pointer to **bool** | Connect to MySQL / MariaDB or PostgreSQL over SSL | [optional] 
**SslRejectUnauthorized** | Pointer to **bool** | With ssl, check the server certificate is signed by a trusted authority. Defaults to true | [optional] 
**SslVerifyIdentity** | Pointer to **bool** | With ssl, check the server certificate matches the host name. Defaults to true | [optional] 
**Username** | Pointer to **string** |  | [optional] 

## Methods

### NewSetupDatabaseRequest

`func NewSetupDatabaseRequest(driver string, ) *SetupDatabaseRequest`

NewSetupDatabaseRequest instantiates a new SetupDatabaseRequest object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewSetupDatabaseRequestWithDefaults

`func NewSetupDatabaseRequestWithDefaults() *SetupDatabaseRequest`

NewSetupDatabaseRequestWithDefaults instantiates a new SetupDatabaseRequest object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetDriver

`func (o *SetupDatabaseRequest) GetDriver() string`

GetDriver returns the Driver field if non-nil, zero value otherwise.

### GetDriverOk

`func (o *SetupDatabaseRequest) GetDriverOk() (*string, bool)`

GetDriverOk returns a tuple with the Driver field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDriver

`func (o *SetupDatabaseRequest) SetDriver(v string)`

SetDriver sets Driver field to given value.


### GetHost

`func (o *SetupDatabaseRequest) GetHost() string`

GetHost returns the Host field if non-nil, zero value otherwise.

### GetHostOk

`func (o *SetupDatabaseRequest) GetHostOk() (*string, bool)`

GetHostOk returns a tuple with the Host field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetHost

`func (o *SetupDatabaseRequest) SetHost(v string)`

SetHost sets Host field to given value.

### HasHost

`func (o *SetupDatabaseRequest) HasHost() bool`

HasHost returns a boolean if a field has been set.

### GetName

`func (o *SetupDatabaseRequest) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *SetupDatabaseRequest) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *SetupDatabaseRequest) SetName(v string)`

SetName sets Name field to given value.

### HasName

`func (o *SetupDatabaseRequest) HasName() bool`

HasName returns a boolean if a field has been set.

### GetPassword

`func (o *SetupDatabaseRequest) GetPassword() string`

GetPassword returns the Password field if non-nil, zero value otherwise.

### GetPasswordOk

`func (o *SetupDatabaseRequest) GetPasswordOk() (*string, bool)`

GetPasswordOk returns a tuple with the Password field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetPassword

`func (o *SetupDatabaseRequest) SetPassword(v string)`

SetPassword sets Password field to given value.

### HasPassword

`func (o *SetupDatabaseRequest) HasPassword() bool`

HasPassword returns a boolean if a field has been set.

### GetPort

`func (o *SetupDatabaseRequest) GetPort() int64`

GetPort returns the Port field if non-nil, zero value otherwise.

### GetPortOk

`func (o *SetupDatabaseRequest) GetPortOk() (*int64, bool)`

GetPortOk returns a tuple with the Port field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetPort

`func (o *SetupDatabaseRequest) SetPort(v int64)`

SetPort sets Port field to given value.

### HasPort

`func (o *SetupDatabaseRequest) HasPort() bool`

HasPort returns a boolean if a field has been set.

### GetSsl

`func (o *SetupDatabaseRequest) GetSsl() bool`

GetSsl returns the Ssl field if non-nil, zero value otherwise.

### GetSslOk

`func (o *SetupDatabaseRequest) GetSslOk() (*bool, bool)`

GetSslOk returns a tuple with the Ssl field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSsl

`func (o *SetupDatabaseRequest) SetSsl(v bool)`

SetSsl sets Ssl field to given value.

### HasSsl

`func (o *SetupDatabaseRequest) HasSsl() bool`

HasSsl returns a boolean if a field has been set.

### GetSslRejectUnauthorized

`func (o *SetupDatabaseRequest) GetSslRejectUnauthorized() bool`

GetSslRejectUnauthorized returns the SslRejectUnauthorized field if non-nil, zero value otherwise.

### GetSslRejectUnauthorizedOk

`func (o *SetupDatabaseRequest) GetSslRejectUnauthorizedOk() (*bool, bool)`

GetSslRejectUnauthorizedOk returns a tuple with the SslRejectUnauthorized field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSslRejectUnauthorized

`func (o *SetupDatabaseRequest) SetSslRejectUnauthorized(v bool)`

SetSslRejectUnauthorized sets SslRejectUnauthorized field to given value.

### HasSslRejectUnauthorized

`func (o *SetupDatabaseRequest) HasSslRejectUnauthorized() bool`

HasSslRejectUnauthorized returns a boolean if a field has been set.

### GetSslVerifyIdentity

`func (o *SetupDatabaseRequest) GetSslVerifyIdentity() bool`

GetSslVerifyIdentity returns the SslVerifyIdentity field if non-nil, zero value otherwise.

### GetSslVerifyIdentityOk

`func (o *SetupDatabaseRequest) GetSslVerifyIdentityOk() (*bool, bool)`

GetSslVerifyIdentityOk returns a tuple with the SslVerifyIdentity field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSslVerifyIdentity

`func (o *SetupDatabaseRequest) SetSslVerifyIdentity(v bool)`

SetSslVerifyIdentity sets SslVerifyIdentity field to given value.

### HasSslVerifyIdentity

`func (o *SetupDatabaseRequest) HasSslVerifyIdentity() bool`

HasSslVerifyIdentity returns a boolean if a field has been set.

### GetUsername

`func (o *SetupDatabaseRequest) GetUsername() string`

GetUsername returns the Username field if non-nil, zero value otherwise.

### GetUsernameOk

`func (o *SetupDatabaseRequest) GetUsernameOk() (*string, bool)`

GetUsernameOk returns a tuple with the Username field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetUsername

`func (o *SetupDatabaseRequest) SetUsername(v string)`

SetUsername sets Username field to given value.

### HasUsername

`func (o *SetupDatabaseRequest) HasUsername() bool`

HasUsername returns a boolean if a field has been set.


[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


