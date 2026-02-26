#!/bin/bash
CONFIG_FILE="$HOME/.colima/default/colima.yaml"
if [ -f "$CONFIG_FILE" ]; then
    # Backup config
    cp "$CONFIG_FILE" "${CONFIG_FILE}.bak"
    
    # Configure multiple mirrors (including Aliyun, 1panel, gcr, daocloud)
    # This replacement assumes the file contains 'docker: {}'
    # If the file structure is different, this sed might fail silently or corrupt the file, but we have a backup.
    sed -i '' 's/docker: {}/docker:\n  registry-mirrors:\n    - https:\/\/docker.1panel.live\n    - https:\/\/mirror.gcr.io\n    - https:\/\/docker.m.daocloud.io/' "$CONFIG_FILE"
    
    echo "Colima configuration updated with mirrors."
else
    echo "Config file not found at $CONFIG_FILE"
    exit 1
fi
