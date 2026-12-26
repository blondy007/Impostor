param([Parameter(Mandatory)][string]$InterfaceAlias)

$ErrorActionPreference = 'Stop'
try {
    $profiles = @(Get-NetConnectionProfile -InterfaceAlias $InterfaceAlias |
        Where-Object { $_.InterfaceAlias -eq $InterfaceAlias })
    if ($profiles.Count -ne 1 -or $profiles[0].NetworkCategory -ne 'Private') {
        throw 'El alias debe identificar un perfil de red privado.'
    }

    $adapters = @([System.Net.NetworkInformation.NetworkInterface]::GetAllNetworkInterfaces() |
        Where-Object {
            $_.NetworkInterfaceType -eq 'Wireless80211' -and $_.OperationalStatus -eq 'Up' -and
            $_.Name -eq $profiles[0].InterfaceAlias
        })
    if ($adapters.Count -ne 1) { throw 'El perfil debe pertenecer a una interfaz Wi-Fi activa.' }

    $addresses = @(Get-NetIPAddress -InterfaceIndex $profiles[0].InterfaceIndex -AddressFamily IPv4 -AddressState Preferred |
        Where-Object {
            $octets = [ipaddress]::Parse($_.IPAddress).GetAddressBytes()
            $octets[0] -eq 10 -or ($octets[0] -eq 172 -and $octets[1] -ge 16 -and $octets[1] -le 31) -or
            ($octets[0] -eq 192 -and $octets[1] -eq 168)
        })
    if ($addresses.Count -ne 1) { throw 'Se requiere una sola IPv4 privada preferida en la Wi-Fi.' }
    $addresses[0].IPAddress
} catch {
    [Console]::Error.WriteLine($_.Exception.Message)
    exit 1
}
