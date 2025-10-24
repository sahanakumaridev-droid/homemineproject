<?php
/**
 * Minimal PHPMailer-like SMTP implementation
 * Works on GoDaddy without external dependencies
 */

class SimpleSMTP {
    private $host;
    private $port;
    private $username;
    private $password;
    private $from_email;
    private $from_name;
    private $to_email;
    private $subject;
    private $body;
    private $reply_to;
    
    public function __construct($host, $port, $username, $password) {
        $this->host = $host;
        $this->port = $port;
        $this->username = $username;
        $this->password = $password;
    }
    
    public function setFrom($email, $name = '') {
        $this->from_email = $email;
        $this->from_name = $name;
    }
    
    public function addAddress($email) {
        $this->to_email = $email;
    }
    
    public function addReplyTo($email) {
        $this->reply_to = $email;
    }
    
    public function setSubject($subject) {
        $this->subject = $subject;
    }
    
    public function setBody($body) {
        $this->body = $body;
    }
    
    public function send() {
        $socket = fsockopen($this->host, $this->port, $errno, $errstr, 30);
        
        if (!$socket) {
            error_log("SMTP Connection failed: $errstr ($errno)");
            return false;
        }
        
        // Read greeting
        fgets($socket, 515);
        
        // EHLO
        fputs($socket, "EHLO " . $_SERVER['HTTP_HOST'] . "\r\n");
        fgets($socket, 515);
        
        // AUTH LOGIN
        fputs($socket, "AUTH LOGIN\r\n");
        fgets($socket, 515);
        
        fputs($socket, base64_encode($this->username) . "\r\n");
        fgets($socket, 515);
        
        fputs($socket, base64_encode($this->password) . "\r\n");
        $auth_response = fgets($socket, 515);
        
        if (strpos($auth_response, '235') === false) {
            error_log("SMTP Auth failed: $auth_response");
            fclose($socket);
            return false;
        }
        
        // MAIL FROM
        fputs($socket, "MAIL FROM: <{$this->from_email}>\r\n");
        fgets($socket, 515);
        
        // RCPT TO
        fputs($socket, "RCPT TO: <{$this->to_email}>\r\n");
        fgets($socket, 515);
        
        // DATA
        fputs($socket, "DATA\r\n");
        fgets($socket, 515);
        
        // Email headers and body
        $email_data = "From: {$this->from_name} <{$this->from_email}>\r\n";
        $email_data .= "To: {$this->to_email}\r\n";
        if ($this->reply_to) {
            $email_data .= "Reply-To: {$this->reply_to}\r\n";
        }
        $email_data .= "Subject: {$this->subject}\r\n";
        $email_data .= "MIME-Version: 1.0\r\n";
        $email_data .= "Content-Type: text/html; charset=UTF-8\r\n";
        $email_data .= "\r\n";
        $email_data .= $this->body;
        $email_data .= "\r\n.\r\n";
        
        fputs($socket, $email_data);
        $response = fgets($socket, 515);
        
        // QUIT
        fputs($socket, "QUIT\r\n");
        fclose($socket);
        
        return strpos($response, '250') !== false;
    }
}
?>
