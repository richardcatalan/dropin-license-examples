import Foundation

// 1-line migration from https://api.lemonsqueezy.com for macOS / iOS apps
enum LicenseClient {
    static let apiBase = "https://api.decadynamics.com"

    static func postLicense(endpoint: String, params: [String: String]) async throws -> (Int, [String: Any]) {
        guard let url = URL(string: "\(apiBase)\(endpoint)") else {
            throw URLError(.badURL)
        }
        var request = URLRequest(url: url)
        request.httpMethod = "POST"
        request.setValue("application/json", forHTTPHeaderField: "Accept")
        request.setValue("application/x-www-form-urlencoded", forHTTPHeaderField: "Content-Type")

        var components = URLComponents()
        components.queryItems = params.map { URLQueryItem(name: $0.key, value: $0.value) }
        request.httpBody = components.percentEncodedQuery?.data(using: .utf8)

        let (data, response) = try await URLSession.shared.data(for: request)
        let status = (response as? HTTPURLResponse)?.statusCode ?? 0
        let json = (try JSONSerialization.jsonObject(with: data) as? [String: Any]) ?? [:]
        return (status, json)
    }

    static func validate(licenseKey: String, instanceId: String? = nil) async throws -> Bool {
        var params = ["license_key": licenseKey]
        if let instanceId, !instanceId.isEmpty {
            params["instance_id"] = instanceId
        }
        let (status, json) = try await postLicense(endpoint: "/v1/licenses/validate", params: params)
        return status == 200 && (json["valid"] as? Bool) == true
    }
}
