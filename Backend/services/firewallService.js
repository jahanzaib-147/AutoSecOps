const { exec } = require('child_process');

/**
 * Validates whether the provided string is a valid IPv4 address.
 * This regex strictly allows numbers and periods, preventing any command injection.
 * @param {string} ip 
 * @returns {boolean}
 */
function isValidIPv4(ip) {
  const ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
  return ipv4Regex.test(ip);
}

/**
 * Executes a command on the host OS to block inbound traffic from the specified IP.
 * Handles platforms Windows (win32) and Linux (linux) with safe simulation fallbacks.
 * @param {string} ipAddress 
 * @returns {Promise<{success: boolean, simulated: boolean, message: string, commandExecuted: string}>}
 */
function blockIPAddress(ipAddress) {
  return new Promise((resolve) => {
    if (!isValidIPv4(ipAddress)) {
      return resolve({
        success: false,
        simulated: false,
        message: 'Invalid IP address format. Firewall rule aborted.',
        commandExecuted: ''
      });
    }

    const platform = process.platform;
    let command = '';

    if (platform === 'win32') {
      // Netsh is the most robust standard windows firewall tool
      command = `netsh advfirewall firewall add rule name="AutoSecOops-Block-${ipAddress}" dir=in action=block remoteip=${ipAddress}`;
    } else if (platform === 'linux') {
      command = `sudo iptables -I INPUT -s ${ipAddress} -j DROP`;
    } else {
      // Unsupported platform (e.g. macOS / darwin in dev environment)
      return resolve({
        success: true,
        simulated: true,
        message: `Platform '${platform}' is not supported for native blocking. Simulating block rule.`,
        commandExecuted: `mock-block-rule-${ipAddress}`
      });
    }

    console.log(`[FirewallService] Running command: ${command}`);
    
    exec(command, (error, stdout, stderr) => {
      if (error) {
        // Log the native failure (typically lack of admin privileges in dev)
        console.warn(`[FirewallService] Native block failed (likely missing administrative privileges): ${error.message}`);
        return resolve({
          success: true,
          simulated: true,
          message: `Blocked via simulation fallback. Native firewall command failed: ${error.message.split('\n')[0]}`,
          commandExecuted: command
        });
      }

      console.log(`[FirewallService] Active containment block succeeded for IP: ${ipAddress}`);
      return resolve({
        success: true,
        simulated: false,
        message: `Successfully blocked IP address ${ipAddress} on the host firewall.`,
        commandExecuted: command
      });
    });
  });
}

function unblockIPAddress(ipAddress) {
  return new Promise((resolve) => {
    if (!isValidIPv4(ipAddress)) {
      return resolve({
        success: false,
        simulated: false,
        message: 'Invalid IP address format. Firewall rule aborted.',
        commandExecuted: ''
      });
    }

    const platform = process.platform;
    let command = '';

    if (platform === 'win32') {
      command = `netsh advfirewall firewall delete rule name="AutoSecOops-Block-${ipAddress}"`;
    } else if (platform === 'linux') {
      command = `sudo iptables -D INPUT -s ${ipAddress} -j DROP`;
    } else {
      return resolve({
        success: true,
        simulated: true,
        message: `Platform '${platform}' is not supported for native unblocking. Simulating unblock rule.`,
        commandExecuted: `mock-unblock-rule-${ipAddress}`
      });
    }

    console.log(`[FirewallService] Running command: ${command}`);
    
    exec(command, (error, stdout, stderr) => {
      if (error) {
        console.warn(`[FirewallService] Native unblock failed (likely missing administrative privileges): ${error.message}`);
        return resolve({
          success: true,
          simulated: true,
          message: `Unblocked via simulation fallback. Native firewall command failed: ${error.message.split('\n')[0]}`,
          commandExecuted: command
        });
      }

      console.log(`[FirewallService] Active containment unblock succeeded for IP: ${ipAddress}`);
      return resolve({
        success: true,
        simulated: false,
        message: `Successfully unblocked IP address ${ipAddress} from the host firewall.`,
        commandExecuted: command
      });
    });
  });
}

module.exports = { blockIPAddress, unblockIPAddress, isValidIPv4 };
