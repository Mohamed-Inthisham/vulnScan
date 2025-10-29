// src/data/mockData.js

export const MOCK_SCAN_DATA = {
  totalIssues: 16,
  modelStatus: 'Active',
  confidenceAvg: 0.89,
  issues: [
    {
      id: 1,
      file: 'src/db/UserDAO.java',
      line: 87,
      vulnerability: 'SQL Injection',
      severity: 'High',
      confidence: 0.92,
      aiExplanation: 'Concatenated user input in SQL query enables injection. Pattern matches known signatures.',
      codeSnippet: [
        { line: 86, code: '...', isVulnerable: false },
        { line: 87, code: 'String q = "SELECT * FROM users WHERE email = \'" + email + "\'";', isVulnerable: true },
        { line: 88, code: 'Statement st = conn.createStatement();', isVulnerable: false },
        { line: 89, code: 'ResultSet rs = st.executeQuery(q);', isVulnerable: false },
      ],
      suggestedFix: 'String q = "SELECT * FROM users WHERE email = ?";\nPreparedStatement ps = conn.prepareStatement(q);\nps.setString(1, email);\nResultSet rs = ps.executeQuery();'
    },
    {
      id: 2,
      file: 'src/utils/EncryptionUtil.py',
      line: 42,
      vulnerability: 'Hardcoded Secret',
      severity: 'Medium',
      confidence: 0.85,
      aiExplanation: 'A secret key is hardcoded directly in the source code, making it vulnerable to extraction.',
      codeSnippet: [
        { line: 41, code: 'def encrypt_data(data):', isVulnerable: false },
        { line: 42, code: '    SECRET_KEY = "my_super_secret_password_123"', isVulnerable: true },
        { line: 43, code: '    # ... encryption logic ...', isVulnerable: false },
      ],
      suggestedFix: 'SECRET_KEY = os.environ.get("ENCRYPTION_SECRET")\n# Load the secret from an environment variable instead of hardcoding it.'
    },
    {
      id: 3,
      file: 'src/native/buffer.c',
      line: 133,
      vulnerability: 'Buffer Overflow',
      severity: 'High',
      confidence: 0.90,
      aiExplanation: 'The `strcpy` function does not perform bounds checking, which can lead to a buffer overflow if the source is larger than the destination.',
      codeSnippet: [
        { line: 132, code: '    char dest[50];', isVulnerable: false },
        { line: 133, code: '    strcpy(dest, user_input);', isVulnerable: true },
        { line: 134, code: '    printf("Input: %s\\n", dest);', isVulnerable: false },
      ],
      suggestedFix: '// Use a safer function like strncpy to prevent overflows.\nstrncpy(dest, user_input, sizeof(dest) - 1);\ndest[sizeof(dest) - 1] = \'\\0\';'
    },
    {
      id: 4,
      file: 'src/web/AuthController.ts',
      line: 58,
      vulnerability: 'Weak Password Policy',
      severity: 'Low',
      confidence: 0.73,
      aiExplanation: 'The password validation logic only checks for a minimum length of 6 characters, which is not considered strong.',
      codeSnippet: [
        { line: 57, code: 'function validatePassword(password: string): boolean {', isVulnerable: false },
        { line: 58, code: '    return password.length >= 6;', isVulnerable: true },
        { line: 59, code: '}', isVulnerable: false },
      ],
      suggestedFix: '// Enforce a stronger policy (e.g., length, uppercase, numbers, symbols).\nreturn password.length >= 12 && /[A-Z]/.test(password) && /[0-9]/.test(password);'
    },
    {
      id: 5,
      file: 'src/api/Upload.go',
      line: 21,
      vulnerability: 'Path Traversal',
      severity: 'High',
      confidence: 0.88,
      aiExplanation: 'User-provided filename is directly concatenated with a directory path without sanitization, allowing for path traversal attacks (`../`).',
      codeSnippet: [
        { line: 20, code: '	filename := r.URL.Query().Get("filename")', isVulnerable: false },
        { line: 21, code: '	filepath := "/var/www/uploads/" + filename', isVulnerable: true },
        { line: 22, code: '	data, _ := ioutil.ReadFile(filepath)', isVulnerable: false },
      ],
      suggestedFix: '// Sanitize the filename to remove directory traversal characters.\nfilename = filepath.Base(filename)\nfilepath := "/var/www/uploads/" + filename'
    },
     {
      id: 6, file: 'src/user/profile.php', line: 102, vulnerability: 'SQL Injection', severity: 'High', confidence: 0.95,
      // ... (details for this issue)
    },
    {
      id: 7, file: 'src/config/settings.json', line: 5, vulnerability: 'Hardcoded Secret', severity: 'Medium', confidence: 0.89,
      // ... (details for this issue)
    },
  ],
};