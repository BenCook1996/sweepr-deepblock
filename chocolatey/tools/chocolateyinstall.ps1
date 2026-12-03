$ErrorActionPreference = 'Stop'

$packageArgs = @{
  packageName    = $env:ChocolateyPackageName
  fileType       = 'EXE'
  url            = 'https://github.com/BenCook1996/sweepr-deepblock/releases/download/v1.4.0/SWEEPRDeepblockSetup.exe'
  softwareName   = 'SWEEPR Deepblock*'
  checksum       = '2A873B4FA3E572C1E2FE641A3FF1729D8946398D429ED1F908B7AA17114A5995'
  checksumType   = 'sha256'
  silentArgs     = '/S'
  validExitCodes = @(0)
}

Install-ChocolateyPackage @packageArgs
