import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createBarang } from 'api/barangSerice';
import { Box, Button, ButtonGroup, VStack } from '@chakra-ui/react';
import ChakraAlert from 'components/alert/ChakraAlert';
import InputField from 'components/fields/InputField';
import Card from 'components/card/Card';

const BarangCreate = () => {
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
      const response = await createBarang(form);
      const { status, message } = response.data;

      if (status) {
        setAlert({
          show: true,
          status: 'success',
          message: `${message}`,
        });
        navigate('/admin/barang');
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
              label="Kode"
              name="kode"
              value={form.kode}
              onChange={handleChange}
              placeholder="BRG_1"
              error={errors.kode}
            />

            <InputField
              label="Nama"
              name="nama"
              value={form.nama}
              onChange={handleChange}
              placeholder="Masukkan nama barang"
              error={errors.nama}
            />

            <InputField
              label="Kategori"
              name="kategori"
              value={form.kategori}
              onChange={handleChange}
              placeholder="Masukkan kategori barang"
              error={errors.kategori}
            />

            <InputField
              label="Harga"
              name="harga"
              type="number"
              value={form.harga}
              onChange={handleChange}
              error={errors.harga}
            />

            <Box mt={4}>
              <ButtonGroup>
                <Button colorScheme="brand" type="submit">
                  Simpan
                </Button>

                <Button
                  colorScheme="orange"
                  type="button"
                  onClick={() => navigate('/admin/barang')}
                >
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

export default BarangCreate;
