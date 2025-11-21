#include <iostream>
#include <algorithm>
#include <cctype>
#include "cpp-httplib/httplib.h"

int main() {
    httplib::Server svr;

    svr.set_mount_point("/", "./");

    svr.Post("/check", [](const httplib::Request& req, httplib::Response& res) {
        std::string text = req.body;

        text.erase(std::remove_if(text.begin(), text.end(),
                                  [](char c){ return !std::isalnum(c); }),
                   text.end());
        std::transform(text.begin(), text.end(), text.begin(), ::tolower);

        std::string reversed = text;
        std::reverse(reversed.begin(), reversed.end());

        if (text == reversed)
            res.set_content("true", "text/plain");
        else
            res.set_content("false", "text/plain");
    });

    std::cout << "Server running on http://localhost:8080" << std::endl;
    svr.listen("localhost", 8080);

    return 0;
}
