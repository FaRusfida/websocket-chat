package com.aml2B.demoWebsocket.Controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.File;
import java.io.IOException;
import java.util.UUID;

@RestController
@RequestMapping("/upload")
@CrossOrigin("*")
public class FileUploadController {

    // ✅ Fixed: Use absolute path inside your project
    private final String UPLOAD_DIR;

    public FileUploadController() {
        // This gets the project root directory
        String projectRoot = System.getProperty("user.dir");
        this.UPLOAD_DIR = projectRoot + "/uploads/";

        File uploadDir = new File(UPLOAD_DIR);
        if (!uploadDir.exists()) {
            boolean created = uploadDir.mkdirs();
            System.out.println("Uploads folder created at: " + UPLOAD_DIR + " → " + created);
        }
    }

    @PostMapping
    public ResponseEntity<String> uploadFile(@RequestParam("file") MultipartFile file) {
        if (file.isEmpty()) {
            return ResponseEntity.badRequest().body("File is empty");
        }

        try {
            String fileName = UUID.randomUUID().toString() + "_" + file.getOriginalFilename();
            File destination = new File(UPLOAD_DIR + fileName);

            file.transferTo(destination);

            String fileUrl = "http://localhost:8080/uploads/" + fileName;

            System.out.println("✅ File uploaded successfully: " + fileUrl);
            return ResponseEntity.ok(fileUrl);

        } catch (IOException e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().body("Upload failed: " + e.getMessage());
        }
    }
}