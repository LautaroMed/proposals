import {
  Title,
  Text,
  Card,
  SimpleGrid,
  Group,
  Button,
  Stepper,
  TextInput,
  FileInput,
  Switch,
  Divider,
  Alert,
  ThemeIcon,
  Select,
} from "@mantine/core";
import {
  IconKey,
  IconBrandAzure,
  IconBrandGoogle,
  IconShieldLock,
  IconUpload,
  IconActivity,
  IconAlertCircle,
  IconPower,
} from "@tabler/icons-react";
import { useState } from "react";

export function SSOSettings() {
  const [active, setActive] = useState(0);
  const [provider, setProvider] = useState<string | null>(null);

  const nextStep = () => setActive((current) => (current < 3 ? current + 1 : current));
  const prevStep = () => setActive((current) => (current > 0 ? current - 1 : current));

  const selectProvider = (name: string) => {
    setProvider(name);
    if (active === 0) nextStep();
  };

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto" }}>
      <Group justify="space-between" mb="xs">
        <div>
          <Title order={2}>Single Sign-On (SSO)</Title>
          <Text c="dimmed">Manage enterprise authentication and IdP connections.</Text>
        </div>
        <Button variant="light" leftSection={<IconShieldLock size={16} />}>
          View Docs
        </Button>
      </Group>

      <Divider my="xl" />

      {/* Enforcement Toggles */}
      <Title order={4} mb="md">
        Enforcement Rules
      </Title>
      <Card withBorder radius="md" mb="xl">
        <Group justify="space-between" align="center" mb="md">
          <div>
            <Text fw={600}>Disable Password Login</Text>
            <Text fz="sm" c="dimmed">
              Forces all users to authenticate via the configured SSO provider.
            </Text>
          </div>
          <Switch size="lg" onLabel="ON" offLabel="OFF" />
        </Group>
        <Group justify="space-between" align="center">
          <div>
            <Text fw={600}>Auto-Provisioning (SCIM)</Text>
            <Text fz="sm" c="dimmed">
              Automatically create and suspend user accounts synced from your IdP.
            </Text>
          </div>
          <Switch size="lg" onLabel="ON" offLabel="OFF" />
        </Group>
      </Card>

      {/* SSO Wizard */}
      <Title order={4} mb="md">
        SSO Configuration Wizard
      </Title>
      <Card withBorder radius="md" p="xl" mb="xl">
        <Stepper active={active} onStepClick={setActive}>
          <Stepper.Step label="Provider" description="Select IdP">
            <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} mt="xl">
              <Card
                withBorder
                shadow={provider === "Okta" ? "sm" : "none"}
                style={{
                  cursor: "pointer",
                  borderColor: provider === "Okta" ? "var(--mantine-color-blue-filled)" : undefined,
                }}
                onClick={() => selectProvider("Okta")}
              >
                <Group justify="center" mb="xs">
                  <ThemeIcon size="xl" variant="light" color="blue">
                    <IconKey size={24} />
                  </ThemeIcon>
                </Group>
                <Text ta="center" fw={500}>
                  Okta
                </Text>
              </Card>
              <Card
                withBorder
                shadow={provider === "Azure" ? "sm" : "none"}
                style={{
                  cursor: "pointer",
                  borderColor:
                    provider === "Azure" ? "var(--mantine-color-blue-filled)" : undefined,
                }}
                onClick={() => selectProvider("Azure")}
              >
                <Group justify="center" mb="xs">
                  <ThemeIcon size="xl" variant="light" color="cyan">
                    <IconBrandAzure size={24} />
                  </ThemeIcon>
                </Group>
                <Text ta="center" fw={500}>
                  Azure AD
                </Text>
              </Card>
              <Card
                withBorder
                shadow={provider === "Google" ? "sm" : "none"}
                style={{
                  cursor: "pointer",
                  borderColor:
                    provider === "Google" ? "var(--mantine-color-blue-filled)" : undefined,
                }}
                onClick={() => selectProvider("Google")}
              >
                <Group justify="center" mb="xs">
                  <ThemeIcon size="xl" variant="light" color="red">
                    <IconBrandGoogle size={24} />
                  </ThemeIcon>
                </Group>
                <Text ta="center" fw={500}>
                  Google Workspace
                </Text>
              </Card>
              <Card
                withBorder
                shadow={provider === "Custom" ? "sm" : "none"}
                style={{
                  cursor: "pointer",
                  borderColor:
                    provider === "Custom" ? "var(--mantine-color-blue-filled)" : undefined,
                }}
                onClick={() => selectProvider("Custom")}
              >
                <Group justify="center" mb="xs">
                  <ThemeIcon size="xl" variant="light" color="gray">
                    <IconShieldLock size={24} />
                  </ThemeIcon>
                </Group>
                <Text ta="center" fw={500}>
                  Custom SAML
                </Text>
              </Card>
            </SimpleGrid>
          </Stepper.Step>

          <Stepper.Step label="Metadata" description="Configure Endpoints">
            <Card withBorder mt="xl">
              <TextInput label="IdP Single Sign-On URL" placeholder="https://..." mb="md" />
              <TextInput label="IdP Issuer URI" placeholder="urn:..." mb="md" />
              <FileInput
                label="Self-signed X.509 Certificate"
                placeholder="Upload .pem or .cert"
                leftSection={<IconUpload size={14} />}
              />
            </Card>
            <Group justify="right" mt="xl">
              <Button variant="default" onClick={prevStep}>
                Back
              </Button>
              <Button onClick={nextStep}>Next step</Button>
            </Group>
          </Stepper.Step>

          <Stepper.Step label="Mapping" description="Mape Attributes">
            <Card withBorder mt="xl">
              <Text fz="sm" c="dimmed" mb="md">
                Map the attributes supplied by your Identity Provider to our system fields.
              </Text>
              <Group grow mb="md">
                <Select
                  label="Email Attribute"
                  defaultValue="Email"
                  data={["Email", "NameID", "user.email"]}
                />
                <Select
                  label="First Name Attribute"
                  defaultValue="FirstName"
                  data={["FirstName", "given_name"]}
                />
                <Select
                  label="Last Name Attribute"
                  defaultValue="LastName"
                  data={["LastName", "family_name"]}
                />
              </Group>
            </Card>
            <Group justify="right" mt="xl">
              <Button variant="default" onClick={prevStep}>
                Back
              </Button>
              <Button onClick={nextStep}>Next step</Button>
            </Group>
          </Stepper.Step>

          <Stepper.Completed>
            <Alert mt="xl" icon={<IconAlertCircle size={16} />} title="Ready to Test" color="blue">
              Before saving this configuration, you must successfully authenticate to verify the
              mapping works.
            </Alert>
            <Group justify="center" mt="xl">
              <Button leftSection={<IconActivity size={16} />} size="md" color="teal">
                Test Connection
              </Button>
            </Group>
          </Stepper.Completed>
        </Stepper>
      </Card>

      {/* Danger Zone */}
      <Divider my="xl" />
      <Title order={4} c="red" mb="md">
        Danger Zone
      </Title>
      <Card withBorder radius="md" style={{ borderColor: "var(--mantine-color-red-6)" }}>
        <Group justify="space-between" align="center" mb="sm">
          <div>
            <Text fw={600}>Revoke Certificate</Text>
            <Text fz="sm" c="dimmed">
              Remove the current loaded certificate. This will instantly break SSO login.
            </Text>
          </div>
          <Button color="red" variant="subtle">
            Revoke
          </Button>
        </Group>
        <Group justify="space-between" align="center">
          <div>
            <Text fw={600}>Disable SSO Configuration</Text>
            <Text fz="sm" c="dimmed">
              Turns off SSO completely and defaults back to standard password login.
            </Text>
          </div>
          <Button color="red" variant="outline" leftSection={<IconPower size={16} />}>
            Disable SSO
          </Button>
        </Group>
      </Card>
    </div>
  );
}
