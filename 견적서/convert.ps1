Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Image]::FromFile('c:\Users\LG3\Downloads\안티그래비티\삼봉노무법인 직인.tif')
$img.Save('c:\Users\LG3\Downloads\안티그래비티\stamp.png', [System.Drawing.Imaging.ImageFormat]::Png)
$img.Dispose()
