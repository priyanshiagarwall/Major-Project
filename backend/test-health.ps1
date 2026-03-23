try {
    $response = Invoke-RestMethod -Uri "http://localhost:4000/" -Method GET
    Write-Host "Health check successful!"
    Write-Host "Response: $response"
} catch {
    Write-Host "Health check failed: $($_.Exception.Message)"
    Write-Host "Status: $($_.Exception.Response.StatusCode.value__)"
}
