import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, ButtonGroup, VStack } from '@chakra-ui/react';
import { createPelanggan } from 'api/pelangganService';
import SelectField from 'components/fields/SelectField';
import InputField from 'components/fields/InputField';
import Card from 'components/card/Card';
import ChakraAlert from 'components/alert/ChakraAlert';

const PelangganCreate = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    kode: '',
    nama: '',
    kategori: '',
    harga: '',
  });
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState({ show: false, status: '', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setErrors({});
      const response = await createPelanggan(form);
      const { status, message } = response.data;

      if (status) {
        setAlert({
          show: true,
          status: 'success',
          message: `${message}`,
        });
        navigate('/admin/pelanggan');
      }
    } catch (error) {
      if (error.response?.data?.errors) {
        setErrors(error.response.data.errors);
        setAlert({
          show: true,
          status: 'error',
          message: error.response.data.message,
        });
      } else {
        setAlert({
          show: true,
          status: 'error',
          message: error.response.data.message,
        });
      }
    }
  };

  return (
    <Box pt={{ base: '130px', md: '80px', xl: '80px' }}>
      <VStack spacing={4} align="stretch" p={0}>
        {alert.show && (
          <ChakraAlert status={alert.status} message={alert.message} />
        )}
        <Card
          flexDirection="column"
          w="100%"
          overflowX={{ sm: 'scroll', lg: 'hidden' }}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <InputField
              label="ID Pelanggan"
              name="id_pelanggan"
              value={form.id_pelanggan}
              onChange={handleChange}
              placeholder="PELANGGAN_01"
              error={errors.id_pelanggan}
            />

            <InputField
              label="Nama"
              name="nama"
              value={form.nama}
              onChange={handleChange}
              placeholder="Masukkan nama pelanggan"
              error={errors.nama}
            />

            <InputField
              label="Domisili"
              name="domisili"
              value={form.domisili}
              onChange={handleChange}
              placeholder="Masukkan domisili pelanggan"
              error={errors.domisili}
            />

            <SelectField
              label="Jenis Kelamin"
              name="jenis_kelamin"
              value={form.jenis_kelamin}
              onChange={handleChange}
              placeholder="Pilih jenis kelamin"
              options={[
                { value: 'Laki-Laki', label: 'Laki-Laki' },
                { value: 'Perempuan', label: 'Perempuan' },
              ]}
              error={errors.jenis_kelamin}
            />

            <Box mt={4}>
              <ButtonGroup>
                <Button colorScheme="brand" type="submit">
                  Simpan
                </Button>

                <Button colorScheme="orange" type="button" onClick={() => navigate('/admin/pelanggan')}>
                  Kembali
                </Button>
              </ButtonGroup>
            </Box>
          </form>
        </Card>
      </VStack>
    </Box>
  );
};

export default PelangganCreate;
