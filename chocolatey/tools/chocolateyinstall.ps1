$ErrorActionPreference = 'Stop'

$packageArgs = @{
  packageName    = $env:ChocolateyPackageName
  fileType       = 'EXE'
  url            = 'https://github.com/BenCook1996/sweepr-deepblock/releases/download/v1.4.0/SWEEPRDeepblockSetup.exe'
  softwareName   = 'SWEEPR Deepblock*'
  checksum       = '1E9DC9A8A8F41CBCB3795EA54FE8E5C6E09FBA0BC1F4DF15B17E74DF910E583E'
  checksumType   = 'sha256'
  silentArgs     = '/S'
  validExitCodes = @(0)
}

Install-ChocolateyPackage @packageArgs
