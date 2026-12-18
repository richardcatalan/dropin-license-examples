package main

import (
	"encoding/json"
	"fmt"
	"net/http"
	"net/url"
	"os"
)

// 1-line migration from https://api.lemonsqueezy.com
const defaultBase = "https://api.decadynamics.com"

func main() {
	apiBase := os.Getenv("DROPIN_API_BASE")
	if apiBase == "" {
		apiBase = defaultBase
	}
	licenseKey := os.Getenv("LICENSE_KEY")
	if licenseKey == "" {
		licenseKey = "DEMO-ACTIVE-KEY"
	}

	resp, err := http.PostForm(apiBase+"/v1/licenses/validate", url.Values{
		"license_key": {licenseKey},
	})
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	var body map[string]any
	if err := json.NewDecoder(resp.Body).Decode(&body); err != nil {
		panic(err)
	}
	fmt.Printf("HTTP %d valid=%v\n", resp.StatusCode, body["valid"])
}
